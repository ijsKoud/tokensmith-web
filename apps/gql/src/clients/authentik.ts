/**
 * The scopes an application offers, from Authentik's public discovery document. Only suggestions for the form,
 * so empty when Authentik does not answer. `offline_access` is left out because the API never grants it.
 */
export async function offeredScopes(slug: string): Promise<string[]> {
	try {
		const path = `/application/o/${encodeURIComponent(slug)}/.well-known/openid-configuration`;
		const response = await fetch(new URL(path, process.env.AUTHENTIK_URL), { signal: AbortSignal.timeout(3000) });
		const { scopes_supported: scopes } = (await response.json()) as { scopes_supported?: unknown };
		return Array.isArray(scopes) ? scopes.filter((s) => typeof s === "string" && s !== "offline_access") : [];
	} catch (error) {
		console.warn(`no scopes for ${slug}`, error);
		return [];
	}
}
