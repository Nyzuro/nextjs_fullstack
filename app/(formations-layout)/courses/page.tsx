import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { SelectStar } from "./select-star";

export default async function Page() {
	const reviews = await prisma.review.findMany();

	const setNewStar = async (reviewId: string, star: number) => {
		"use server";

		await prisma.review.update({
			where: {
				id: reviewId,
			},
			data: {
				star,
			},
		});

		revalidatePath("/courses");
	};

	return (
		<Card>
			<CardHeader>
				<CardTitle></CardTitle>
			</CardHeader>

			<CardContent className="flex flex-col gap-4">
				{reviews.map((review) => (
					<Card key={review.id}>
						<CardHeader>
							<SelectStar
								star={review.star}
								setNewStar={setNewStar.bind(null, review.id)}
							/>
							<CardTitle>{review.name}</CardTitle>
						</CardHeader>

						<CardContent>
							<p>{review.review}</p>
						</CardContent>
					</Card>
				))}
			</CardContent>
		</Card>
	);
}
