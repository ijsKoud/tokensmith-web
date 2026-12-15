import { createAuth } from "@repo/auth";

export const auth = createAuth(["openid", "profile", "tokensmith_groups"]);
