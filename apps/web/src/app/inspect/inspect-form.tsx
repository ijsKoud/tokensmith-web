"use client";

import { useMutation } from "@apollo/client/react";
import { useState } from "react";
import { ErrorText } from "@/components/error-text";
import { InspectionView } from "@/components/inspection-view";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { InspectTokenDocument } from "@/lib/graphql/generated";

export function InspectForm() {
	const [inspect, { data, error, loading }] = useMutation(InspectTokenDocument, { fetchPolicy: "no-cache" });
	const [token, setToken] = useState("");
	return (
		<div className="space-y-4">
			<form
				className="space-y-3"
				onSubmit={(event) => {
					event.preventDefault();
					inspect({ variables: { token } }).catch(() => {}); // shown from `error`
				}}
			>
				<Label htmlFor="token">Token</Label>
				<Textarea
					id="token"
					name="token"
					required
					autoComplete="off"
					spellCheck={false}
					className="min-h-40 font-mono text-xs break-all md:text-xs"
					value={token}
					onChange={(e) => setToken(e.target.value)}
				/>
				<Button disabled={loading}>Inspect</Button>
			</form>
			<ErrorText>{error?.message}</ErrorText>
			{data && <InspectionView inspection={data.inspectToken} />}
		</div>
	);
}
