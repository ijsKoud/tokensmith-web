"use client";

import { useQuery } from "@apollo/client/react";
import { QueryError } from "@/components/query-error";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ApplicationDocument } from "@/lib/graphql/generated";
import { CreateToken } from "./create-token";

export function ApplicationDetails({ slug }: { slug: string }) {
	const { data, error, refetch } = useQuery(ApplicationDocument, { variables: { slug } });
	// Keep showing what we have when only a refetch failed: tokens on this page are shown once.
	if (!data) return error ? <QueryError error={error} retry={() => refetch()} /> : <p role="status">Loading…</p>;
	const app = data.application;

	return (
		<div className="space-y-8">
			<h1 className="text-2xl font-semibold">{app.name}</h1>
			<CreateToken slug={app.slug} suggestions={app.scopes} />
			<section className="space-y-2">
				<h2 className="text-lg font-semibold">History</h2>
				{error && <QueryError error={error} retry={() => refetch()} />}
				{app.history.length === 0 ? (
					<p className="text-sm text-muted-foreground">No tokens requested yet.</p>
				) : (
					<Table>
						<TableHeader>
							<TableRow>
								{["When", "Who", "Type", "Scopes"].map((heading) => (
									<TableHead key={heading}>{heading}</TableHead>
								))}
							</TableRow>
						</TableHeader>
						<TableBody>
							{app.history.map((entry, i) => (
								<TableRow key={i}>
									<TableCell>
										{new Date(entry.createdAt).toLocaleString("en-GB", { timeZone: "Europe/Amsterdam" })}
									</TableCell>
									<TableCell>{entry.username}</TableCell>
									<TableCell>
										<Badge variant="outline">{entry.type === "M2M" ? "M2M" : "User"}</Badge>
									</TableCell>
									<TableCell className="whitespace-normal">{entry.scopes}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				)}
			</section>
		</div>
	);
}
