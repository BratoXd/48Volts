import { IconBolt } from '@tabler/icons-react'

export function Logo() {
  return (
    <div className="wordmark">
      <span className="wordmark-num">4</span>
      <IconBolt size={24} stroke={1.5} className="wordmark-bolt" aria-hidden="true" />
      <span className="wordmark-num">8</span>
      <span className="wordmark-tag">volts studio</span>
    </div>
  )
}
