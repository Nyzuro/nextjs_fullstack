import { ModeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import PageLayout from "@/Layout";
import { prisma } from "@/lib/prisma";
import { X } from "lucide-react";
import { revalidatePath } from "next/cache";
import Link from "next/link";
import { SelectStar } from "./(formations-layout)/courses/select-star";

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
				<form
					className="flex flex-col gap-4"
					action={async (formData) => {
						"use server";

						const name = formData.get("name") as string;
						const review = formData.get("review") as string;

						await prisma.review.create({
							data: {
								review: review,
								name: name,
								star: 5,
							},
						});

						revalidatePath("/");
					}}
				>
					<div className="space-y-2">
						<Label htmlFor="name">Nom</Label>
						<Input type="text" name="name" id="name"></Input>
					</div>
					<div className="space-y-2">
						<Label htmlFor="review">Review</Label>
						<Textarea name="review" id="review"></Textarea>
					</div>
					<Button type="submit">Submit</Button>
				</form>
			</Card>
		</PageLayout>
	);
}
