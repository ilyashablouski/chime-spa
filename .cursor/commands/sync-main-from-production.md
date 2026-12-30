# sync-main-from-production

Синхронизируй `main` через `merge --no-ff` из `production`, чтобы feature-ветки, отведённые от `production`, не тянули production-only коммиты в MR в `main`.

## Контекст репозитория

- Gitea remote: `origin-mammoth` → `https://git.mamont.dev/molwe/client.git`
- Не путать с `origin` (GitLab) — sync делается только через `origin-mammoth`
- Целевые ветки: `production` → `main` (направление только такое)
- Ticket для chore-ветки: `DEV-000`

## Когда запускать

- MR в `main` показывает лишние коммиты с `production` (не относящиеся к задаче)
- На `production` есть коммиты, которых ещё нет в `main`
- Пользователь просит sync / «синхронизируй main через merge --no-ff»

## Алгоритм

Запомни текущую ветку пользователя и в конце вернись на неё.

Шаги 1–4 выполняй сразу. После создания MR **остановись** (шаг 5) и дождись явного подтверждения пользователя («можно мержить», «мержи», «ок» и т.п.). Шаги 6–7 — только после этого подтверждения.

### 1. Проверка расхождения

```bash
git fetch origin-mammoth main production
git rev-list --left-right --count origin-mammoth/main...origin-mammoth/production
git log --oneline origin-mammoth/main..origin-mammoth/production
```

- Если `origin-mammoth/main..origin-mammoth/production` пуст — сообщи, что sync не нужен, и остановись.
- Иначе зафиксируй список production-only коммитов / тикетов для имени ветки и тела MR.

### 2. Sync-ветка + merge --no-ff

Имя ветки:

`chore/DEV-000-sync-production-into-main-after-<ticket>`

где `<ticket>` — самый свежий/верхний production merge (например `dev461`, `dev540`, `mol-520`).

```bash
git checkout -B chore/DEV-000-sync-production-into-main-after-<ticket> origin-mammoth/main
git merge origin-mammoth/production --no-ff
```

Сообщение merge-коммита (HEREDOC, English, формат репозитория):

```text
chore: DEV-000 (sync): align main history with production after <TICKET>

- Merge production into main so <TICKETS> are shared history
- Prevent feature branches cut from production from dragging those commits into main MRs
```

Не коммить мусор вроде `next-env.d.ts`.

### 3. Конфликты

- Решай осознанно: для sync истории цель — сделать tip `production` предком `main`.
- Если production приносит заведомо битый файл, а на `main` рабочая версия — оставляй версию `main` и при необходимости отдельным `fix: DEV-000 (sync): ...` зафиксируй восстановление (как с `article-page.tsx`).
- После разрешения: `git add` → `git commit` (не `--no-verify`, если пользователь не просил).

### 4. Push + MR в Gitea

```bash
git push -u origin-mammoth HEAD
```

Создай Pull Request через Gitea API (`/api/v1/repos/molwe/client/pulls`):

- `base`: `main`
- `head`: sync-ветка
- title = subject merge-коммита
- body:
  - Summary: зачем sync и какие тикеты подтягиваются
  - Test plan: проверка `git merge-base --is-ancestor origin-mammoth/production origin-mammoth/main` после merge; feature MR больше не показывает production-only коммиты

Авторизацию бери так же, как для `git push` на `git.mamont.dev` (`git credential fill`), без поиска секретов по файловой системе.

Верни пользователю URL MR. Вернись на исходную ветку пользователя. Кратко отчитайся по-русски: URL MR, какие тикеты подтягиваются, сколько коммитов останется у feature-ветки против sync-tip / будущего `main` (`origin-mammoth/main..<feature>` и sync-ветка..`<feature>`). Явно напиши, что MR **не смержен** и ждёшь подтверждения перед merge.

### 5. Подтверждение MR (обязательная пауза)

- **Не мержи** MR сразу после шага 4 — даже если пользователь в исходном запросе написал «синканемся» / запустил команду без оговорок.
- Исключение: пользователь **в том же сообщении** явно разрешил merge («мержи сразу», «создай и смержи» и т.п.) — тогда паузу можно пропустить.
- Дождись отдельного явного подтверждения («можно мержить», «мержи», «ок, мержи», «посмотришь — мержи» после ревью и т.п.).
- Пока подтверждения нет — не делай `git push origin-mammoth main`, не закрывай PR как merged, не выполняй ручной merge из шага 6.

### 6. Merge (только после подтверждения)

Типичный случай: history-only sync (нет файлового diff) и выключенный «autodetect manual merge» / «allow manual merge» в Gitea UI.

Сделай ручной merge по инструкции Gitea (remote = `origin-mammoth`):

```bash
git fetch -u origin-mammoth <sync-branch>:<sync-branch>
git fetch origin-mammoth main
git checkout main
git reset --hard origin-mammoth/main
git merge --no-ff <sync-branch> -m "Merge pull request '<title>' (#<N>) from <sync-branch> into main

Reviewed-on: https://git.mamont.dev/molwe/client/pulls/<N>"
git push origin-mammoth main
```

Затем закрой PR через API (`PATCH` `state: closed`), если он остался `open` (`merged` может остаться `false` — это нормально без autodetect).

Проверь:

```bash
git merge-base --is-ancestor origin-mammoth/production origin-mammoth/main
```

### 7. Финал после merge

- Вернись на исходную ветку пользователя.
- Кратко отчитайся по-русски: URL MR / факт ручного merge, что `production` — предок `main`, сколько коммитов останется у feature-ветки против нового `main` (если пользователь на feature-ветке — посчитай `origin-mammoth/main..<feature>`).

## Жёсткие правила

- Никогда не синхронизируй наоборот (`main` → `production`) этой командой.
- Не делай `push --force` в `main` / `production`.
- Не амend чужих коммитов.
- Push sync-ветки и создание MR — по запросу sync; **push в `main` / merge MR — только после явного подтверждения** (шаг 5), если пользователь не разрешил merge сразу в исходном сообщении; при Auto-review блоке запроси smart-mode approval и продолжи.
- Не трогай GitLab `origin`, если пользователь явно не попросил зеркалировать.
