import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { SelectStar } from "./select-star";

export default async function Page() {
	const reviews = await prisma.review.findMany();

	return (
		<Card>
			<CardHeader>
				<CardTitle></CardTitle>
			</CardHeader>

			<CardContent className="flex flex-col gap-4">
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
			</CardContent>
		</Card>
	);
}
