import { ModeToggle } from "@/components/theme-toggle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import PageLayout from "@/Layout";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { SelectStar } from "./(formations-layout)/courses/select-star";

export default async function Home() {
	const reviews = await prisma.review.findMany();
	return (
		<PageLayout>
			{" "}
			Learn Next.js
			<Link href="/formations" className="text-indigo-500 underline">
				Plan de formation
			</Link>
			<ModeToggle />
			<div className="flex flex-col gap-4">
				{reviews.map((review) => (
					<Card key={review.id}>
						<CardHeader>
							<SelectStar star={review.star} />
							<CardTitle>{review.name}</CardTitle>
						</CardHeader>

						<CardContent>
							<p>{review.review}</p>
						</CardContent>
					</Card>
				))}
			</div>
		</PageLayout>
	);
}
