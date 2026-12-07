import { Suspense } from "react";
import { getViewer } from "@/lib/viewer";

// Reads the viewer per request. It must stay inside <Suspense> so the page builds with cacheComponents on.
async function ViewerLine() {
  const viewer = await getViewer();
  return viewer ? (
    <p>
      Signed in as <strong>{viewer.email}</strong>.
    </p>
  ) : (
    <p>No viewer.</p>
  );
}

// `/` answers 200 with or without a viewer: Stoda's health checks call it with none.
export default function Home() {
  return (
    <main className="mx-auto flex max-w-2xl flex-1 flex-col justify-center gap-4 px-8 py-24 font-sans">
      <h1 className="text-3xl font-semibold">Your Stoda app</h1>
      <Suspense fallback={<p>Loading…</p>}>
        <ViewerLine />
      </Suspense>
      <p className="text-zinc-600 dark:text-zinc-400">
        Edit <code>app/page.tsx</code> to start building.
      </p>
    </main>
  );
}
