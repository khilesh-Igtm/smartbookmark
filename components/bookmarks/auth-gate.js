export function AuthGate({ user, onLogin, onLogout }) {
  if (!user) {
    return (
      <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <p className="text-sm text-slate-700">Authentication is Google-only for this app.</p>
        <button
          type="button"
          onClick={onLogin}
          className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          Continue with Google
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-slate-700">
        Signed in as <span className="font-semibold">{user.email}</span>
      </p>
      <button
        type="button"
        onClick={onLogout}
        className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200"
      >
        Log out
      </button>
    </div>
  );
}
