// Purpose: kerangka loading dengan efek kilau (kelas .skeleton di styles/index.css).
// Contract: tidak diatur kontrak (khusus tampilan).

export function Skeleton({ className = '', style }) {
  return <div aria-hidden className={`skeleton ${className}`} style={style} />
}

function Loading({ className = '', children }) {
  return (
    <div role="status" className={className}>
      <span className="sr-only">Memuat data...</span>
      {children}
    </div>
  )
}

export function BlockSkeleton() {
  return (
    <Loading className="space-y-3 p-5">
      <Skeleton className="h-5 w-1/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-4/5" />
    </Loading>
  )
}

const BAR_HEIGHTS = ['55%', '80%', '40%', '95%', '65%', '50%', '75%']

export function ChartSkeleton({ height = 260 }) {
  return (
    <Loading>
      <div className="flex items-end gap-3 px-2" style={{ height }}>
        {BAR_HEIGHTS.map((barHeight) => (
          <Skeleton key={barHeight} className="flex-1 rounded-b-none" style={{ height: barHeight }} />
        ))}
      </div>
    </Loading>
  )
}

function CardSkeleton({ children }) {
  return <div className="card">{children}</div>
}

export function DashboardSkeleton() {
  return (
    <Loading className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((index) => (
          <CardSkeleton key={index}>
            <div className="flex items-center gap-4">
              <Skeleton className="size-11 shrink-0 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-1/2" />
                <Skeleton className="h-6 w-3/4" />
              </div>
            </div>
          </CardSkeleton>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {[0, 1].map((index) => (
          <CardSkeleton key={index}>
            <Skeleton className="mb-4 h-6 w-1/3" />
            <ChartSkeleton height={220} />
          </CardSkeleton>
        ))}
      </div>
      <CardSkeleton>
        <Skeleton className="mb-4 h-6 w-1/2" />
        <Skeleton className="h-56 w-full" />
      </CardSkeleton>
    </Loading>
  )
}

/** Dipakai saat halaman (lazy) sedang diunduh. */
export function PageSkeleton() {
  return (
    <Loading className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>
      <CardSkeleton>
        <div className="flex gap-3">
          <Skeleton className="h-11 w-40" />
          <Skeleton className="h-11 w-40" />
        </div>
      </CardSkeleton>
      <DashboardSkeleton />
    </Loading>
  )
}
