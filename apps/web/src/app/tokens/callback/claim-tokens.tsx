"use client";

import { useMutation } from "@apollo/client/react";
import { useEffect, useRef } from "react";
import { TokenView } from "@/components/token-view";
import { ErrorText } from "@/components/error-text";
import { ClaimTokensDocument } from "@/lib/graphql/generated";

const ERRORS: Record<string, string> = {
	login_denied: "The login was cancelled or denied, so no token was made.",
	exchange_failed: "Authentik refused to hand out the token. The API log says why."
};

export function ClaimTokens({ code, error }: { code?: string; error?: string }) {
	const [claim, result] = useMutation(ClaimTokensDocument, { fetchPolicy: "no-cache" });
	const claimed = useRef(false);

	useEffect(() => {
		// A code works once, also guard against React running effects twice in development.
		if (!code || claimed.current) return;
		claimed.current = true;
		claim({ variables: { code } })
			.catch(() => {}) // shown from `result.error`
			.finally(() => window.history.replaceState(null, "", "/tokens/callback"));
	}, [claim, code]);

	if (result.data) return <TokenView tokens={result.data.claimTokens} />;
	if (result.error) return <ErrorText>{result.error.message}. Start the login again from the application.</ErrorText>;
	if (error) return <ErrorText>{ERRORS[error] ?? "The login failed."}</ErrorText>;
	if (code) return <p role="status">Fetching your tokens…</p>;
	return <p className="text-sm">Nothing to show. Tokens are only shown once, right after you create them.</p>;
}
