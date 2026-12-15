import { requireSession } from "@/lib/require-session";
import { ApplicationDetails } from "./application-details";

export default async function AppPage({ params }: { params: Promise<{ slug: string }> }) {
	await requireSession();
	const { slug } = await params;
	return <ApplicationDetails slug={slug} />;
}
