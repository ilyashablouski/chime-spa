import { ChimeAudioPicker } from '@/features/chimes/components/ChimeAudioPicker'
import { ChimeModePicker } from '@/features/chimes/components/ChimeModePicker'
import { SecondHandToggle } from '@/features/chimes/components/SecondHandToggle'
import { TowerPicker } from '@/features/chimes/components/TowerPicker'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card'

const SECTIONS = [
  { title: 'Звук боя', Content: ChimeAudioPicker },
  { title: 'Когда слушать бой', Content: ChimeModePicker },
]

export const ChimesPage = () => (
  <>
    <TowerPicker />
    <Card>
      <CardHeader>
        <CardTitle>Циферблат</CardTitle>
      </CardHeader>
      <CardContent>
        <SecondHandToggle />
      </CardContent>
    </Card>
    <div className="grid gap-4 lg:grid-cols-2">
      {SECTIONS.map(({ title, Content }) => (
        <Card key={title}>
          <CardHeader>
            <CardTitle>{title}</CardTitle>
          </CardHeader>
          <CardContent>
            <Content />
          </CardContent>
        </Card>
      ))}
    </div>
  </>
)
