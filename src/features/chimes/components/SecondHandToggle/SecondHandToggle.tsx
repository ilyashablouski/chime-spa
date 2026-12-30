import { useChimeStore } from '@/features/chimes/store/chimeStore'
import { Label } from '@/shared/components/ui/label'
import { Switch } from '@/shared/components/ui/switch'

export const SecondHandToggle = () => {
  const showSecondHand = useChimeStore((state) => state.showSecondHand)
  const setShowSecondHand = useChimeStore((state) => state.setShowSecondHand)

  const handleCheckedChange = (checked: boolean) => setShowSecondHand(checked)

  return (
    <div className="flex items-center gap-3">
      <Switch id="second-hand" checked={showSecondHand} onCheckedChange={handleCheckedChange} />
      <Label htmlFor="second-hand">Секундная стрелка</Label>
    </div>
  )
}
