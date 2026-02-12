export function BookmarkForm({ onSubmit, title, setTitle, url, setUrl, isAdding }) {
  return (
    <form onSubmit={onSubmit} className="mt-6 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
      <input
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Title"
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-amber-600/30 transition focus:ring"
      />
      <input
        type="text"
        value={url}
        onChange={(event) => setUrl(event.target.value)}
        placeholder="URL (example.com)"
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-amber-600/30 transition focus:ring"
      />
      <button
        type="submit"
        disabled={isAdding}
        className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-amber-500 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isAdding ? "Adding..." : "Add"}
      </button>
    </form>
  );
}
