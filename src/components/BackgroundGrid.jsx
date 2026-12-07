export default function BackgroundGrid() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-black transform-gpu"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 15% 15%, rgba(6, 182, 212, 0.10), transparent 42%), radial-gradient(circle at 85% 80%, rgba(34, 211, 238, 0.08), transparent 42%)',
        }}
      />
      <div className="absolute inset-0 bg-grid-pattern opacity-65" />
    </div>
  )
}
