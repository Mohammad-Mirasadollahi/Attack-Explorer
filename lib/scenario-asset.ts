/**
 * Reads a prepared file of public/scenario-data inside a Worker route.
 * Routes must use this and never import lib/attack-scenarios: with hundreds of scenarios the full
 * text would exceed the Worker's start-up time, CPU time and memory.
 */
export async function fetchScenarioAsset(fileName: string, requestUrl: string): Promise<Response | null> {
  const url = new URL(`/scenario-data/${encodeURIComponent(fileName)}`, requestUrl);
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare');
    const { env } = await getCloudflareContext({ async: true });
    const response = await env.ASSETS.fetch(url);
    if (response.ok) return response;
  } catch {
    // Local `next dev` has no ASSETS binding — fall through to a same-origin fetch.
  }
  try {
    const response = await fetch(url);
    return response.ok ? response : null;
  } catch {
    return null;
  }
}
