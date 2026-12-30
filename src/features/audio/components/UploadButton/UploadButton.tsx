import { Upload } from 'lucide-react'
import { useRef, type ChangeEvent } from 'react'
import { Button } from '@/shared/components/ui/button'

type UploadButtonProps = {
  label: string
  onSelect: (file: File) => void
}

export const UploadButton = ({ label, onSelect }: UploadButtonProps) => {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) onSelect(file)
    event.target.value = ''
  }

  return (
    <>
      <Button variant="outline" onClick={() => inputRef.current?.click()}>
        <Upload />
        {label}
      </Button>
      <input ref={inputRef} type="file" accept="audio/*" className="hidden" onChange={handleChange} />
    </>
  )
}
