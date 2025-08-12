import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { VIDEOS } from "@app/formations/data";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
	const videos = VIDEOS;

	const result = videos.flatMap((video) => {
		const params = video.lessons.map((lesson) => ({
			videoId: video.id,
			lessonId: lesson.id,
		}));
		return params;
	});

	console.log(result);

	return result;
}

export default async function Page(props: {
	params: Promise<{ videoId: string; lessonId: string }>;
}) {
	const params = await props.params;
	const video = VIDEOS.find((video) => video.id === params.videoId);
	const lesson = video?.lessons.find((lesson) => lesson.id === params.lessonId);

	if (!lesson) {
		notFound();
	}

	await new Promise((resolve) => setTimeout(resolve, 500));

	return (
		<Card>
			<CardHeader>
				<CardTitle>{lesson?.title}</CardTitle>
			</CardHeader>

			<CardContent className="flex flex-col gap-4">{lesson?.description}</CardContent>
			<CardFooter>
				<Link href={`/formations/videos/${video?.id}`}>Back</Link>
			</CardFooter>
		</Card>
	);
}
