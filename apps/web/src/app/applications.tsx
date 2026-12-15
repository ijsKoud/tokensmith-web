"use client";

import { useQuery } from "@apollo/client/react";
import Link from "next/link";
import { QueryError } from "@/components/query-error";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ApplicationsDocument } from "@/lib/graphql/generated";

export function Applications() {
	const { data, error, loading, refetch } = useQuery(ApplicationsDocument);
	if (error) return <QueryError error={error} retry={() => refetch()} />;
	if (loading || !data) return <p role="status">Loading…</p>;
	if (data.applications.length === 0)
		return (
			<p className="text-sm text-muted-foreground">
				No applications for you yet. You need to be in a <code>tokensmith-&lt;slug&gt;</code> group in Authentik.
			</p>
		);
	return (
		<ul className="grid gap-3 sm:grid-cols-2">
			{data.applications.map((app) => (
				<li key={app.slug}>
					<Link href={`/apps/${app.slug}`}>
						<Card className="hover:bg-muted/50">
							<CardHeader>
								<CardTitle>{app.name}</CardTitle>
								<CardDescription>{app.slug}</CardDescription>
							</CardHeader>
						</Card>
					</Link>
				</li>
			))}
		</ul>
	);
}
