import { SignIn } from "@repo/ui/sign-in";
import { KeyRound } from "lucide-react";
import { signIn } from "@/app/actions";

export default function SignInPage() {
	return (
		<SignIn
			name="tokensmith"
			description="Create and inspect the tokens for your applications."
			icon={<KeyRound className="size-7" />}
			action={signIn}
		/>
	);
}
