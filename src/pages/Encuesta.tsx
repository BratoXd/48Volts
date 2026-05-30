import { useParams } from 'react-router-dom'

export default function Encuesta() {
  const { token } = useParams()
  return <p>Encuesta — {token}</p>
}
