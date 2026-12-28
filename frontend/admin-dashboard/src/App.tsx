function App() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <section className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
        <p className="text-xs font-semibold tracking-widest text-sky-400 uppercase">
          Admin Dashboard
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-white">
          AT YOUR GYM
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          React, Vite, TypeScript, dan Tailwind CSS v4 berhasil diinisialisasi.
        </p>
        <div className="mt-6 flex items-center gap-2 rounded-lg bg-sky-500/10 px-3 py-2 text-xs font-medium text-sky-300 ring-1 ring-sky-500/30">
          <span className="h-2 w-2 rounded-full bg-sky-400"></span>
          React &amp; Tailwind CSS v4 aktif
        </div>
      </section>
    </main>
  );
}

export default App;
