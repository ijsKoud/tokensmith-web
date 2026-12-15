import assert from "node:assert/strict";
import { test } from "node:test";
import { api, toError } from "./tokensmith-api.ts";

test("API errors keep their detail and get a code", () => {
	const error = toError(404, { detail: "No such application" });
	assert.equal(error.message, "No such application");
	assert.equal(error.extensions.code, "NOT_FOUND");
	assert.equal(toError(502, null).extensions.code, "BAD_GATEWAY");
	assert.equal(toError(503, "oops").message, "The tokensmith API answered 503");
	assert.equal(toError(401, { detail: "A valid bearer token is required." }).extensions.code, "UNAUTHENTICATED");
});

test("no token and an unreachable API become clear errors", async () => {
	await assert.rejects(api("", "/v1/apps"), { extensions: { code: "UNAUTHENTICATED", upstreamStatus: 401 } });
	process.env.API_URL = "http://127.0.0.1:1";
	await assert.rejects(api("Bearer x", "/v1/apps"), { message: "Could not reach the tokensmith API" });
});
