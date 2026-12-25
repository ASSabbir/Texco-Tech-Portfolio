export default function Loading() {
  return (
    <div className="wrap section" aria-busy="true">
      <div className="skeleton h-12 w-2/3 max-w-md" />
      <div className="skeleton mt-4 h-5 w-full max-w-xl" />
      <div className="mt-10 grid gap-4 lg:grid-cols-12">
        <div className="skeleton hidden h-96 lg:col-span-3 lg:block" />
        <div className="grid gap-3 lg:col-span-9">{[0, 1, 2, 3].map((i) => <div key={i} className="skeleton h-36" />)}</div>
      </div>
    </div>
  );
}
