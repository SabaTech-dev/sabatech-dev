// Minimal Cloudflare Pages Function typings mirroring @cloudflare/workers-types,
// so functions/ type-checks without adding a dependency.

interface EventContext<E = unknown> {
  request: Request;
  params: Record<string, string | string[]>;
  data: Record<string, unknown>;
  env: E;
  next: (input?: Request | string, init?: RequestInit) => Promise<Response>;
  waitUntil: (promise: Promise<unknown>) => void;
  passThroughOnException: () => void;
}

type PagesFunction<E = unknown> = (context: EventContext<E>) => Response | Promise<Response>;
