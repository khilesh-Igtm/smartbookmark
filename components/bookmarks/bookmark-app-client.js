"use client";

import { AuthGate } from "@/components/bookmarks/auth-gate";
import { BookmarkForm } from "@/components/bookmarks/bookmark-form";
import { BookmarkHeader } from "@/components/bookmarks/bookmark-header";
import { BookmarkList } from "@/components/bookmarks/bookmark-list";
import { useBookmarkApp } from "@/hooks/use-bookmark-app";

export function BookmarkAppClient() {
  const {
    addBookmark,
    bookmarks,
    deleteBookmark,
    isAdding,
    isLoading,
    isSupabaseConfigured,
    loginWithGoogle,
    logout,
    message,
    setTitle,
    setUrl,
    tableMissing,
    title,
    url,
    user,
  } = useBookmarkApp();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#fff7ed_0%,#f1f5f9_45%,#e2e8f0_100%)] p-6 text-slate-900 md:p-10">
      <main className="mx-auto max-w-4xl">
        <section className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-xl backdrop-blur md:p-8">
          <BookmarkHeader />

          {!isSupabaseConfigured ? (
            <p className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              Missing env vars. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in
              `.env.local`.
            </p>
          ) : null}

          {tableMissing ? (
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <p className="font-semibold">Database setup required</p>
              <p className="mt-1">
                Run the SQL in <code>supabase/schema.sql</code> inside Supabase SQL Editor, then
                refresh this page.
              </p>
            </div>
          ) : null}

          {isLoading ? (
            <p className="mt-6 text-sm text-slate-500">Loading session...</p>
          ) : (
            <div className="mt-8">
              <AuthGate user={user} onLogin={loginWithGoogle} onLogout={logout} />

              {user ? (
                <>
                  <BookmarkForm
                    onSubmit={addBookmark}
                    title={title}
                    setTitle={setTitle}
                    url={url}
                    setUrl={setUrl}
                    isAdding={isAdding}
                  />
                  <BookmarkList bookmarks={bookmarks} onDelete={deleteBookmark} />
                </>
              ) : null}
            </div>
          )}

          {message ? <p className="mt-5 text-sm text-red-700">{message}</p> : null}
        </section>
      </main>
    </div>
  );
}
