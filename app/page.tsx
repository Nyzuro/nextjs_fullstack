import { ModeToggle } from "@/components/theme-toggle";
import PageLayout from "@/Layout";
import Link from "next/link";

export default function Home() {
	return (
		<PageLayout>
			{" "}
			Learn Next.js
			<Link href="/formations" className="text-indigo-500 underline">
				Plan de formation
			</Link>
			<ModeToggle />
		</PageLayout>
	);
}
