import { headers } from 'next/headers';

export type Viewer = { email: string };

// Stoda signs the viewer in at the edge and passes the verified email in this header only.
export async function getViewer(): Promise<Viewer | null> {
  const email = (await headers()).get('x-stoda-viewer-email');
  if (email) return { email };
  // Local development only: never in a production build or a Stoda-built image.
  const local = process.env.LOCAL_VIEWER_EMAIL;
  if (local && process.env.NODE_ENV !== 'production' && !process.env.X_STODA_VERSION) {
    return { email: local };
  }
  return null;
}

// Wraps a route handler: answers 401 with an empty body, without running it, when there is no viewer.
export function withViewer<A extends unknown[]>(handler: (...args: A) => Response | Promise<Response>) {
  return async (...args: A): Promise<Response> =>
    (await getViewer()) ? handler(...args) : new Response(null, { status: 401 });
}
