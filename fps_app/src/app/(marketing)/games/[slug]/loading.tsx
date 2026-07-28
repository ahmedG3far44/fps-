export default function GameDetailLoading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <div className="size-10 border-2 border-primary-container/30 border-t-primary-container rounded-full animate-spin" />
        <p className="text-sm text-on-surface-variant">Loading game details...</p>
      </div>
    </div>
  )
}
