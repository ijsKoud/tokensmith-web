import { api } from "../../clients/tokensmith-api.ts";
import type { Inspection, Resolvers } from "../../generated/types.ts";

export const resolvers: Resolvers = {
	Mutation: {
		inspectToken: (_, { token }, { authorization }) => api<Inspection>(authorization, "/v1/inspect", { token })
	}
};
