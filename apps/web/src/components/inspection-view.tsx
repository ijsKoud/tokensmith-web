import type { CheckStatus, InspectTokenMutation } from "@/lib/graphql/generated";
import { Json } from "./json";
import { Badge } from "./ui/badge";

const BADGE = {
	PASS: { variant: "secondary", className: "bg-green-100 text-green-900 dark:bg-green-950 dark:text-green-300" },
	FAIL: { variant: "destructive", className: "" },
	SKIPPED: { variant: "secondary", className: "" }
} as const satisfies Record<CheckStatus, unknown>;

type Inspection = InspectTokenMutation["inspectToken"];

function Block({ title, value }: { title: string; value: unknown }) {
	return (
		<section className="space-y-1">
			<h3 className="text-sm font-semibold">{title}</h3>
			<pre className="overflow-x-auto rounded-lg border bg-muted/50 p-3 text-xs">
				<Json value={value} />
			</pre>
		</section>
	);
}

export function InspectionView({ inspection }: { inspection: Inspection }) {
	return (
		<div className="space-y-3" aria-live="polite">
			{/* One line, so the header and claims sit high on the page. The details are in the badge's tooltip and for screen readers. */}
			<ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
				{(["signature", "expiry", "issuer"] as const).map((name) => {
					const check = inspection.checks[name];
					return (
					<li key={name} className="flex items-center gap-1.5" title={check.detail}>
						<span className="font-medium capitalize">{name}</span>
						<Badge {...BADGE[check.result]}>{check.result}</Badge>
						<span className={check.result === "PASS" ? "sr-only" : "text-muted-foreground"}>{check.detail}</span>
					</li>
					);
				})}
			</ul>
			<Block title="Header" value={inspection.header} />
			<Block title="Claims" value={inspection.claims} />
		</div>
	);
}
