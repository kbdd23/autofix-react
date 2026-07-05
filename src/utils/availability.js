const STORAGE_KEY = 'autofix_tickets'

export function getHorasOcupadas(fecha, excludeId = null) {
  if (!fecha) return new Set()
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return new Set()
  const tickets = JSON.parse(raw)
  const ocupadas = tickets
    .filter((t) => t.fecha === fecha && t.id !== excludeId && t.estado !== 'cancelado')
    .map((t) => t.hora)
  return new Set(ocupadas)
}
