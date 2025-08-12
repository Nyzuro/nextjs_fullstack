import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { VIDEOS } from "@app/formations/data";
import Link from "next/link";

export default async function Page(props: {
	params: Promise<{ videoId: string; lessonId: string }>;
}) {
	const params = await props.params;
	const video = VIDEOS.find((video) => video.id === params.videoId);
	const lesson = video?.lessons.find((lesson) => lesson.id === params.lessonId);

	if (!lesson) {
		throw new Error("Invalid lesson");
	}

	await new Promise((resolve) => setTimeout(resolve, 500));

	return (
		<Card>
			<CardHeader>
				<CardTitle>{lesson?.title}</CardTitle>
			</CardHeader>

			<CardContent className="flex flex-col gap-4">{lesson?.description}</CardContent>
			<CardFooter>
				<Link href="/formations">Back</Link>
			</CardFooter>
		</Card>
	);
}
