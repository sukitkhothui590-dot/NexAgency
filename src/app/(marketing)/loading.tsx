export default function MarketingLoading() {
  return (
    <div className="mx-auto max-w-6xl animate-pulse px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-col items-center gap-4">
        <div className="h-4 w-24 rounded-full bg-mkt-border/40" />
        <div className="h-10 w-72 rounded-lg bg-mkt-border/30 sm:w-96" />
        <div className="h-5 w-64 rounded-lg bg-mkt-border/20 sm:w-80" />
      </div>

      <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col gap-4 rounded-2xl border border-mkt-border/30 p-6"
            style={{ backgroundColor: "var(--color-mkt-light-alt)" }}
          >
            <div className="h-6 w-28 rounded bg-mkt-border/30" />
            <div className="h-4 w-full rounded bg-mkt-border/20" />
            <div className="h-4 w-3/4 rounded bg-mkt-border/20" />
            <div className="mt-auto h-10 w-full rounded-lg bg-mkt-border/20" />
          </div>
        ))}
      </div>
    </div>
  );
}
