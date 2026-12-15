import type { Metadata } from "next";
import Link from "next/link";
import { ApolloProvider } from "@/components/apollo-provider";
import { SessionWatcher } from "@/components/session-watcher";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { signOut } from "./actions";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = { title: "tokensmith" };
export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
	const user = await auth.getUser();
	const timeLeft = user ? await auth.getSessionTimeLeft() : null;
	return (
		<html lang="en" className={cn("font-sans", geist.variable)}>
			<body className="mx-auto max-w-3xl p-4 sm:p-6">
				{user && (
					<header className="mb-8 flex flex-wrap items-center gap-4 border-b pb-3">
						<Link href="/" className="font-semibold">
							tokensmith
						</Link>
						<nav className="flex gap-4 text-sm">
							<Link href="/">Applications</Link>
							<Link href="/inspect">Inspect</Link>
						</nav>
						<form action={signOut} className="ml-auto flex items-center gap-3 text-sm">
							<span>{user.name}</span>
							<Button variant="outline">Sign out</Button>
						</form>
					</header>
				)}
				<ApolloProvider>
					<main>{children}</main>
				</ApolloProvider>
				{timeLeft !== null && <SessionWatcher timeLeft={timeLeft} />}
				<Toaster position="bottom-right" />
			</body>
		</html>
	);
}
