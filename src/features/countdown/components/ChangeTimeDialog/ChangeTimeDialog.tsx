import { Clock } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { useCountdownStore } from '@/features/countdown/store/countdownStore'
import { Button } from '@/shared/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/components/ui/dialog'
import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'
import { getNextNewYearDate, toDateTimeLocalValue } from '@/shared/utils/time'

export const ChangeTimeDialog = () => {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const setTargetAt = useCountdownStore((state) => state.setTargetAt)

  const applyTarget = (date: Date) => {
    setTargetAt(date.toISOString())
    setOpen(false)
    toast.success('Время боя обновлено')
  }

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) setDraft(toDateTimeLocalValue(new Date(useCountdownStore.getState().targetAt)))
    setOpen(nextOpen)
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const date = new Date(draft)
    if (Number.isNaN(date.getTime()) || date.getTime() <= Date.now()) {
      toast.error('Укажите дату и время в будущем')
      return
    }
    applyTarget(date)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="secondary" size="lg" className="max-md:h-8 max-md:px-2 max-md:text-xs">
          <Clock />
          Изменить время
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Время боя курантов</DialogTitle>
          <DialogDescription>По умолчанию отсчёт идёт до полуночи 1 января.</DialogDescription>
        </DialogHeader>
        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <Label htmlFor="target-at">Дата и время</Label>
          <Input id="target-at" type="datetime-local" value={draft} onChange={(event) => setDraft(event.target.value)} />
          <Button type="submit">Сохранить</Button>
          <Button type="button" variant="ghost" onClick={() => applyTarget(getNextNewYearDate())}>
            До Нового года
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
