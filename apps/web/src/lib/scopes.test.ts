import assert from "node:assert/strict";
import { test } from "node:test";
import { scopeBody, toggleScope } from "./scopes.ts";

test("scopes are optional and split on spaces or commas", () => {
	assert.equal(scopeBody("  "), undefined);
	assert.deepEqual(scopeBody(" openid, profile  email\n"), { scopes: ["openid", "profile", "email"] });
});

test("a suggested scope toggles in and out of the input", () => {
	assert.equal(toggleScope("", "openid"), "openid");
	assert.equal(toggleScope("openid,", "email"), "openid email");
	assert.equal(toggleScope("openid email", "openid"), "email");
});
