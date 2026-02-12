export function BookmarkHeader() {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="border-l-4 border-amber-600 pl-4">
          <h1 className="text-4xl font-semibold tracking-tight">Smart Bookmark App</h1>
        </div>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold tracking-wide text-amber-800">
          Next.js + Supabase
        </span>
      </div>

      <p className="mt-6 text-slate-600">
        Sign in with Google, add private bookmarks, and watch updates appear in realtime.
      </p>
    </>
  );
}
