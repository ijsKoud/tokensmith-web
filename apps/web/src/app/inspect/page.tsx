import { requireSession } from "@/lib/require-session";
import { InspectForm } from "./inspect-form";

export default async function InspectPage() {
	// Sign in before pasting, so the pasted token is not lost to a redirect.
	await requireSession();
	return (
		<div className="space-y-4">
			<h1 className="text-2xl font-semibold">Inspect a token</h1>
			<InspectForm />
		</div>
	);
}
