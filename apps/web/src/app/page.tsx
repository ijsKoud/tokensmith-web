import { requireSession } from "@/lib/require-session";
import { Applications } from "./applications";

export default async function Dashboard() {
	await requireSession();
	return (
		<div className="space-y-4">
			<h1 className="text-2xl font-semibold">Applications</h1>
			<Applications />
		</div>
	);
}
