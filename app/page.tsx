import { ModeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import PageLayout from "@/Layout";
import { prisma } from "@/lib/prisma";
import { X } from "lucide-react";
import { revalidatePath } from "next/cache";
import Link from "next/link";
import { SelectStar } from "./(formations-layout)/courses/select-star";
import { ReviewForm } from "./review-form";

export default async function Home() {
	const reviews = await prisma.review.findMany();

	const changeStar = async (reviewId: string, star: number) => {
		"use server";

		await prisma.review.update({
			where: {
				id: reviewId,
			},
			data: {
				star: star,
			},
		});

		revalidatePath("/");
	};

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
					<Card key={review.id} className="relative">
						<div className="absolute right-4 top-4">
							<form>
								<Button
									formAction={async () => {
										"use server";

										await prisma.review.delete({
											where: {
												id: review.id,
											},
										});

										revalidatePath("/");
									}}
									size="sm"
									variant="outline"
								>
									<X />
								</Button>
							</form>
						</div>
						<CardHeader>
							<SelectStar
								star={review.star}
								OnStarChange={changeStar.bind(null, review.id)}
							/>
							<CardTitle>{review.name}</CardTitle>
						</CardHeader>

						<CardContent>
							<p>{review.review}</p>
						</CardContent>
					</Card>
				))}
			</div>
			<Card className="px-4">
				<ReviewForm />
			</Card>
		</PageLayout>
	);
}
