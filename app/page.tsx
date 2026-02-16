"use client";

import { useCounterStore } from "@/lib/store/counter-store";

export default function Home() {
  const count = useCounterStore((state) => state.count);
  const hasHydrated = useCounterStore((state) => state.hasHydrated);
  const increment = useCounterStore((state) => state.increment);
  const decrement = useCounterStore((state) => state.decrement);
  const reset = useCounterStore((state) => state.reset);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-8 px-6">
        <h1 className="text-center text-3xl font-semibold tracking-tight">
          Zustand Persist Counter
        </h1>

        <p className="text-center text-sm text-zinc-400">
          Refresh the page to verify that the counter value is persisted.
        </p>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 px-8 py-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
            Current Count
          </p>
          <p className="mt-3 text-6xl font-bold tabular-nums">
            {hasHydrated ? count : "..."}
          </p>
        </div>

        <div className="grid w-full max-w-md grid-cols-3 gap-3">
          <button
            type="button"
            onClick={decrement}
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-center font-medium hover:bg-zinc-800"
          >
            -1
          </button>
          <button
            type="button"
            onClick={reset}
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-center font-medium hover:bg-zinc-800"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={increment}
            className="rounded-lg border border-emerald-500 bg-emerald-500/20 px-4 py-3 text-center font-semibold text-emerald-300 hover:bg-emerald-500/30"
          >
            +1
          </button>
        </div>
      </div>
    </main>
  );
}
