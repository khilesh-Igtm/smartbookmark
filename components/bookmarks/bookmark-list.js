export function BookmarkList({ bookmarks, onDelete }) {
  return (
    <div className="mt-6 space-y-3">
      {bookmarks.length === 0 ? (
        <p className="rounded-lg border border-dashed border-slate-300 p-5 text-sm text-slate-500">
          No bookmarks yet.
        </p>
      ) : (
        bookmarks.map((bookmark) => (
          <article
            key={bookmark.id}
            className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <h2 className="truncate font-medium text-slate-900">{bookmark.title}</h2>
              <a
                href={bookmark.url}
                target="_blank"
                rel="noreferrer"
                className="truncate text-sm text-blue-700 underline"
              >
                {bookmark.url}
              </a>
            </div>
            <button
              type="button"
              onClick={() => onDelete(bookmark.id)}
              className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-medium text-red-700 transition hover:bg-red-100"
            >
              Delete
            </button>
          </article>
        ))
      )}
    </div>
  );
}
