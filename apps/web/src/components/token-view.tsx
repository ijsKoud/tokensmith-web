"use client";

import { useMutation } from "@apollo/client/react";
import { useEffect, useState } from "react";
import { InspectTokenDocument, type TokenFieldsFragment } from "@/lib/graphql/generated";
import { ErrorText } from "./error-text";
import { InspectionView } from "./inspection-view";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Textarea } from "./ui/textarea";

function TokenField({ label, value }: { label: string; value: string }) {
	const [copied, setCopied] = useState(false);
	const [revealed, setRevealed] = useState(false);
	const [inspect, inspection] = useMutation(InspectTokenDocument, { fetchPolicy: "no-cache" });
	const name = label.toLowerCase();

	useEffect(() => {
		inspect({ variables: { token: value } }).catch(() => {}); // shown from `inspection.error`
	}, [inspect, value]);

	return (
		<section className="space-y-2">
			<div className="flex flex-wrap items-center justify-between gap-2">
				<h2 className="font-medium">{label}</h2>
				<div className="flex gap-2">
					<Button variant="outline" aria-expanded={revealed} onClick={() => setRevealed(!revealed)}>
						{revealed ? "Hide" : "Reveal"} {name}
					</Button>
					<Button variant="outline" onClick={() => navigator.clipboard.writeText(value).then(() => setCopied(true))}>
						{copied ? "Copied" : `Copy ${name}`}
					</Button>
				</div>
			</div>
			{revealed && (
				<Textarea aria-label={label} readOnly value={value} className="h-32 font-mono text-xs break-all md:text-xs" />
			)}
			<ErrorText>{inspection.error?.message}</ErrorText>
			{inspection.data && <InspectionView inspection={inspection.data.inspectToken} />}
		</section>
	);
}

/** Tokens only live in this page's memory: leaving or reloading it loses them. */
export function TokenView({ tokens }: { tokens: TokenFieldsFragment }) {
	return (
		<Card aria-live="polite">
			<CardHeader>
				<CardTitle>Copy these now</CardTitle>
				<CardDescription>
					They are shown once and not stored.
					{tokens.expiresIn ? ` Expires in ${Math.round(tokens.expiresIn / 60)} minutes.` : ""}
					{tokens.scope && <span className="block">Scopes: {tokens.scope}</span>}
				</CardDescription>
			</CardHeader>
			<CardContent className="space-y-6">
				<TokenField key={`access ${tokens.accessToken}`} label="Access token" value={tokens.accessToken} />
				{tokens.idToken && <TokenField key={`id ${tokens.idToken}`} label="ID token" value={tokens.idToken} />}
			</CardContent>
		</Card>
	);
}
