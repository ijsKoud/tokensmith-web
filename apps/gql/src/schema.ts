import { readFileSync } from "node:fs";
import { createApplication, createModule, gql } from "graphql-modules";
import { resolvers as applications } from "./modules/applications/resolvers.ts";
import { resolvers as inspect } from "./modules/inspect/resolvers.ts";
import { resolvers as tokens } from "./modules/tokens/resolvers.ts";

const feature = (id: string, resolvers: object) =>
	createModule({
		id,
		typeDefs: gql(readFileSync(new URL(`./modules/${id}/schema.graphql`, import.meta.url), "utf8")),
		resolvers: resolvers as never
	});

export const application = createApplication({
	modules: [feature("applications", applications), feature("tokens", tokens), feature("inspect", inspect)]
});
