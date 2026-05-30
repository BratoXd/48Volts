import { useParams } from 'react-router-dom'

export default function Equipo() {
  const { token } = useParams()
  return <p>Equipo — {token}</p>
}
