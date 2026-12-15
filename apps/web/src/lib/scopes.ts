/** The request body for the scopes a user typed; none means every scope the application offers. */
export function scopeBody(input: string): { scopes: string[] } | undefined {
	const scopes = input.split(/[\s,]+/).filter(Boolean);
	return scopes.length > 0 ? { scopes } : undefined;
}

/** Adds the scope to what the user typed, or removes it when it is already there. */
export function toggleScope(input: string, scope: string): string {
	const scopes = scopeBody(input)?.scopes ?? [];
	return (scopes.includes(scope) ? scopes.filter((s) => s !== scope) : [...scopes, scope]).join(" ");
}
