import { api } from "../../clients/tokensmith-api.ts";
import type { Resolvers, Tokens } from "../../generated/types.ts";

const path = (slug: string, type: "m2m" | "user") => `/v1/apps/${encodeURIComponent(slug)}/tokens/${type}`;
/** No scopes means every scope the application offers. */
const body = (scopes?: string[] | null) => (scopes?.length ? { scopes } : undefined);

export const resolvers: Resolvers = {
	Mutation: {
		createMachineToken: (_, { slug, scopes }, { authorization }) =>
			api<Tokens>(authorization, path(slug, "m2m"), body(scopes), "POST"),
		startUserLogin: async (_, { slug, scopes }, { authorization }) =>
			(await api<{ authorizationUrl: string }>(authorization, path(slug, "user"), body(scopes), "POST")).authorizationUrl,
		claimTokens: (_, { code }, { authorization }) => api<Tokens>(authorization, "/v1/tokens/claim", { code })
	}
};
