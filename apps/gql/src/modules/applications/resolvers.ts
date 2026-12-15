import { GraphQLError } from "graphql";
import { offeredScopes } from "../../clients/authentik.ts";
import { api } from "../../clients/tokensmith-api.ts";
import type { AppRecord } from "../../context.ts";
import type { Resolvers } from "../../generated/types.ts";

const list = (authorization: string) => api<AppRecord[]>(authorization, "/v1/apps");

export const resolvers: Resolvers = {
	Query: {
		applications: (_, __, { authorization }) => list(authorization),
		application: async (_, { slug }, { authorization }) => {
			const app = (await list(authorization)).find((a) => a.slug === slug);
			if (!app) throw new GraphQLError("No such application", { extensions: { code: "NOT_FOUND" } });
			return app;
		}
	},
	Application: {
		scopes: (app) => offeredScopes(app.slug),
		history: (app, _, { authorization }) => api(authorization, `/v1/apps/${encodeURIComponent(app.slug)}/history`)
	}
};
