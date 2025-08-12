import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { VIDEOS } from "../../data";

export async function generateStaticParams() {
	const videos = VIDEOS;

	const result = videos.map((video) => ({
		videoId: video.id,
	}));

	return result;
}

export default async function Page(props: { params: Promise<{ videoId: string }> }) {
	const params = await props.params;

	const video = VIDEOS.find((video) => video.id === params.videoId);

	if (!video) {
		throw new Error("Invalid video");
	}

	await new Promise((resolve) => setTimeout(resolve, 600));

	return (
		<Card>
			<CardHeader>
				<CardTitle>{video?.title}</CardTitle>
			</CardHeader>

			<CardContent className="flex flex-col gap-4">
				<ul className="list-disc list-inside">
					{video?.lessons.map((lesson) => (
						<li key={lesson.id}>
							<Link
								href={`/formations/videos/${video.id}/lessons/${lesson.id}`}
								className="text-indigo-500 underline"
							>
								{lesson.title}
							</Link>
						</li>
					))}
				</ul>
			</CardContent>
			<CardFooter>
				<Link href="/formations">Back</Link>
			</CardFooter>
		</Card>
	);
}
