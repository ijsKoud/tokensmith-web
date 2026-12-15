import { requireSession } from "@/lib/require-session";
import { ClaimTokens } from "./claim-tokens";

export default async function CallbackPage({ searchParams }: { searchParams: Promise<{ code?: string; error?: string }> }) {
	await requireSession();
	const { code, error } = await searchParams;
	return (
		<div className="space-y-4">
			<h1 className="text-2xl font-semibold">User token</h1>
			{/* Always the same element, so a re-render after the URL is cleaned does not drop the tokens. */}
			<ClaimTokens code={code} error={error} />
		</div>
	);
}
