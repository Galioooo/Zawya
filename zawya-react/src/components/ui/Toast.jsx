export function Toast({ message }) {
  if (!message) return null
  return (
    <div className="toast toast--show">
      {message}
    </div>
  )
}
