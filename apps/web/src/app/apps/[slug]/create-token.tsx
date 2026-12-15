"use client";

import { useMutation } from "@apollo/client/react";
import { useState } from "react";
import { ErrorText } from "@/components/error-text";
import { TokenView } from "@/components/token-view";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ApplicationDocument, CreateMachineTokenDocument, StartUserLoginDocument } from "@/lib/graphql/generated";
import { scopeBody, toggleScope } from "@/lib/scopes";

export function CreateToken({ slug, suggestions }: { slug: string; suggestions: string[] }) {
	const [scopes, setScopes] = useState("");
	const selected = scopeBody(scopes)?.scopes ?? [];
	// no-cache: tokens never land in Apollo's cache.
	const [createMachineToken, machine] = useMutation(CreateMachineTokenDocument, {
		fetchPolicy: "no-cache",
		refetchQueries: [ApplicationDocument] // the history
	});
	const [startUserLogin, user] = useMutation(StartUserLoginDocument, { fetchPolicy: "no-cache" });
	const pending = machine.loading || user.loading;
	const error = machine.error ?? user.error;
	const tokens = machine.data?.createMachineToken;

	async function create(type: string) {
		const variables = { slug, scopes: scopeBody(scopes)?.scopes };
		machine.reset();
		user.reset();
		try {
			if (type === "user") {
				const { data } = await startUserLogin({ variables });
				if (data) window.location.assign(data.startUserLogin);
			} else await createMachineToken({ variables });
		} catch {
			// shown from the mutation's `error`
		}
	}
	return (
		<div className="space-y-4">
			<form
				className="space-y-3"
				onSubmit={(event) => {
					event.preventDefault();
					create((event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") ?? "m2m");
				}}
			>
				<div className="space-y-1">
					<Label htmlFor="scopes">
						Scopes <span className="font-normal text-muted-foreground">(optional, empty means all)</span>
					</Label>
					<Input
						id="scopes"
						name="scopes"
						placeholder="openid profile"
						value={scopes}
						onChange={(e) => setScopes(e.target.value)}
					/>
					{suggestions.length > 0 && (
						<div role="group" aria-label="Suggested scopes" className="flex flex-wrap gap-2 pt-1">
							{suggestions.map((scope) => (
								<Button
									key={scope}
									type="button"
									size="sm"
									variant={selected.includes(scope) ? "default" : "outline"}
									aria-pressed={selected.includes(scope)}
									onClick={() => setScopes(toggleScope(scopes, scope))}
								>
									{scope}
								</Button>
							))}
						</div>
					)}
				</div>
				<div className="flex flex-wrap gap-2">
					<Button name="type" value="m2m" disabled={pending}>
						Create M2M token
					</Button>
					<Button name="type" value="user" variant="outline" disabled={pending}>
						Create user token
					</Button>
				</div>
			</form>
			<ErrorText>{error?.message}</ErrorText>
			{tokens && <TokenView tokens={tokens} />}
		</div>
	);
}
