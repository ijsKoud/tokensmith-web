export type Context = {
	/** `Bearer <access token>` of the signed-in user, as the web app sent it. */
	authorization: string;
};

/** An application as the API lists it; the other fields are resolved on demand. */
export type AppRecord = { slug: string; name: string };
