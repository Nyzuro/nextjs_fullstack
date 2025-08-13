"use server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const addReviewAction = async (formData: FormData) => {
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
};
