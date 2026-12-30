# Ассеты курантов для three.js

Production-набор из 4 типов курантов: **Спасская башня**, **Биг-Бен**, **Классические куранты**, **Куранты Минска («Ворота Минска»)**.

## Структура

```
chimes-assets/
├── buildings/            # здания, 1920×1080 (Full HD), WebP lossless, альфа-канал
│   ├── spasskaya.webp
│   ├── bigben.webp
│   ├── classic.webp
│   └── minsk.webp
├── faces/                # циферблаты с цифрами, БЕЗ стрелок, 1024×1024, WebP lossless + alpha
│   ├── spasskaya.webp    # чёрный циферблат, золотые римские цифры (радиальные), золотые лучи
│   ├── bigben.webp       # опаловый белый, римские цифры, прусско-синий обод с золотом
│   ├── classic.webp      # кремовый, римские цифры, «железнодорожная» минутная шкала
│   └── minsk.webp        # белый, арабские цифры, стальной обод
├── hands/<тип>/          # стрелки, 1024×1024, WebP lossless + alpha
│   ├── hour.webp
│   ├── minute.webp
│   └── second.webp
├── previews/<тип>.jpg    # собранное превью (10:09:36)
├── manifest.json         # все координаты, размеры, pivot
├── preview.html          # живое превью всех часов (открыть в браузере)
└── README.md
```

## Гарантии для production

1. **Прозрачность**: все WebP сохранены lossless с полноценным альфа-каналом (RGBA). Фон за зданиями полностью прозрачный, кромки антиалиасированы (суперсэмплинг 4×).
2. **Pivot в центре оси**: у каждой стрелки ось вращения — точно центр текстуры `(512, 512)` = нормализованный `(0.5, 0.5)`. Стрелка нарисована вертикально вверх (на 12 часов), противомассой вниз; ось симметрии проходит через центр.
3. **Единые размеры**: все циферблаты и все стрелки — `1024×1024`, один и тот же pivot. Здания — `1920×1080`. Поэтому циферблат и стрелки одного типа накладываются друг на друга 1:1 без пересчёта.

## Геометрия текстур (в пикселях текстуры 1024×1024)

| Параметр | Значение |
|---|---|
| Pivot (центр вращения) | `(512, 512)` |
| Радиус циферблата (белая/тёмная область) | `440` |
| Внешний радиус обода | `500` |
| Кончик часовой стрелки | `255–270` от центра (см. `handTipInTexture` в manifest) |
| Кончик минутной | `395–400` |
| Кончик секундной | `415–420` |

## Размещение на здании

В `manifest.json` для каждого типа:

```json
"placement": {
  "centerPx": [953.7, 505.1],      // центр циферблата на здании 1920×1080 (Y вниз)
  "whiteDialDiameterPx": 94.5,     // диаметр белого диска на здании
  "facePlanePx": 110.0             // размер плоскости циферблата И стрелок в px здания
}
```

`facePlanePx` уже учитывает обод текстуры: плоскость циферблата и все три плоскости стрелок имеют одинаковый размер `facePlanePx × facePlanePx` и один центр `centerPx`.

## Использование в three.js

```js
import * as THREE from 'three';

const manifest = await (await fetch('chimes-assets/manifest.json')).json();
const loader = new THREE.TextureLoader();
const PX = 1 / 100; // масштаб: 100 px = 1 world unit

function tex(url) {
  const t = loader.load(url);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function createClock(type) {
  const c = manifest.clocks[type];
  const group = new THREE.Group();
  const mat = (t) => new THREE.MeshBasicMaterial({
    map: t, transparent: true, depthWrite: false,
  });

  const building = new THREE.Mesh(new THREE.PlaneGeometry(1920 * PX, 1080 * PX), mat(tex(c.building)));
  group.add(building);

  const [cx, cy] = c.placement.centerPx;
  const S = c.placement.facePlanePx * PX;
  const x = (cx - 1920 / 2) * PX;   // canvas Y вниз -> three.js Y вверх
  const y = (1080 / 2 - cy) * PX;

  const face = new THREE.Mesh(new THREE.PlaneGeometry(S, S), mat(tex(c.face)));
  face.position.set(x, y, 0.01);
  group.add(face);

  const hands = {};
  let z = 0.02;
  for (const name of ['hour', 'minute', 'second']) {
    // PlaneGeometry центрирован, pivot текстуры = центр canvas,
    // поэтому rotation.z вращает стрелку точно вокруг её оси.
    const m = new THREE.Mesh(new THREE.PlaneGeometry(S, S), mat(tex(c.hands[name])));
    m.position.set(x, y, z);
    z += 0.01;
    group.add(m);
    hands[name] = m;
  }

  function update(date = new Date()) {
    const s = date.getSeconds() + date.getMilliseconds() / 1000;
    const m = date.getMinutes() + s / 60;
    const h = (date.getHours() % 12) + m / 60;
    hands.hour.rotation.z   = -(h / 12) * Math.PI * 2;
    hands.minute.rotation.z = -(m / 60) * Math.PI * 2;
    hands.second.rotation.z = -(s / 60) * Math.PI * 2;
  }

  return { group, update };
}

// в кадре: clock.update() каждый frame
```

Важно:
- `transparent: true` обязателен; `depthWrite: false` + небольшой разнос по Z убирает z-fighting слоёв.
- Вращение по часовой стрелке = **отрицательный** `rotation.z`; 0 = 12 часов.
- Для резкости при наклоне камеры включите `anisotropy` и mipmaps (генерируются автоматически для POT-текстур 1024).

## Примечания

- У реальных курантов Спасской башни и Биг-Бена нет секундной стрелки — она добавлена как опциональный слой (можно не использовать).
- Римские цифры идут в порядке `I, II, III, IV, V, VI, VII, VIII, IX, X, XI, XII` (четвёрка — `IV`).
- Циферблаты и стрелки отрисованы векторно с суперсэмплингом 4× — это гарантирует математически точный pivot и идентичную геометрию всех текстур.
