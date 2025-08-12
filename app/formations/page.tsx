import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { VIDEOS } from "./data";

export default function Page() {
	return (
		<div className="flex flex-col p-4 gap-4 max-w-md mx-auto min-h-full border-x">
			<Card>
				<CardHeader>
					<CardTitle>Plan de formation</CardTitle>
				</CardHeader>

				<CardContent className="flex flex-col gap-4">
					{VIDEOS.map((video) => (
						<Link
							key={video.id}
							href={`/formations/${video.id}`}
							className="text-indigo-500 underline"
						>
							{video.title}
						</Link>
					))}
				</CardContent>
			</Card>
		</div>
	);
}
