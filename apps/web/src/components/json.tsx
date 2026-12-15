import { Fragment } from "react";

const color = {
	key: "text-sky-700 dark:text-sky-300",
	string: "text-emerald-700 dark:text-emerald-300",
	number: "text-amber-700 dark:text-amber-300",
	other: "text-fuchsia-700 dark:text-fuchsia-300"
};

/** Indented, coloured JSON. React escapes every value, so claims cannot inject markup. */
export function Json({ value, indent = "" }: { value: unknown; indent?: string }) {
	if (value === null || typeof value !== "object") {
		const type = typeof value === "string" ? "string" : typeof value === "number" ? "number" : "other";
		return <span className={color[type]}>{JSON.stringify(value)}</span>;
	}
	const list = Array.isArray(value);
	const entries = Object.entries(value);
	const inner = `${indent}  `;
	if (entries.length === 0) return list ? "[]" : "{}";
	return (
		<>
			{list ? "[" : "{"}
			{entries.map(([key, item], i) => (
				<Fragment key={key}>
					{"\n"}
					{inner}
					{!list && (
						<>
							<span className={color.key}>{JSON.stringify(key)}</span>:{" "}
						</>
					)}
					<Json value={item} indent={inner} />
					{i < entries.length - 1 && ","}
				</Fragment>
			))}
			{"\n"}
			{indent}
			{list ? "]" : "}"}
		</>
	);
}
