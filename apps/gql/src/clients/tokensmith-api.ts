import { GraphQLError } from "graphql";

const CODES: Record<number, string> = {
	400: "BAD_USER_INPUT",
	401: "UNAUTHENTICATED",
	403: "FORBIDDEN",
	404: "NOT_FOUND",
	502: "BAD_GATEWAY"
};

const fail = (message: string, code: string, upstreamStatus?: number) =>
	new GraphQLError(message, { extensions: { code, upstreamStatus } });

/** Turns the API's ProblemDetail into a GraphQL error the web app can act on. */
export function toError(status: number, problem: unknown): GraphQLError {
	const code = CODES[status] ?? "INTERNAL_SERVER_ERROR";
	if (status === 401) return fail("Your session is no longer valid. Sign in again.", code, status);
	const detail = (problem as { detail?: unknown } | null)?.detail;
	return fail(typeof detail === "string" ? detail : `The tokensmith API answered ${status}`, code, status);
}

export async function api<T>(authorization: string, path: string, body?: unknown, method = body === undefined ? "GET" : "POST"): Promise<T> {
	if (!authorization) throw toError(401, null);
	let response: Response;
	try {
		response = await fetch(new URL(path, process.env.API_URL), {
			method,
			headers: { Authorization: authorization, ...(body !== undefined && { "Content-Type": "application/json" }) },
			body: body === undefined ? undefined : JSON.stringify(body),
			signal: AbortSignal.timeout(15_000)
		});
	} catch (error) {
		console.error("tokensmith API unreachable", error);
		throw fail("Could not reach the tokensmith API", "UPSTREAM_UNAVAILABLE");
	}
	if (!response.ok) throw toError(response.status, await response.json().catch(() => null));
	return (await response.json()) as T;
}
