import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

export const SelectStar = (props: { star: number }) => {
	return (
		<div className="flex items-center gap-1">
			{Array.from({ length: 5 }).map((_, i) => {
				const isFilled = i < props.star;
				return (
					<div key={i}>
						<Star className={cn("text-yellow-400", { "fill-yellow-400": isFilled })} />
					</div>
				);
			})}
		</div>
	);
};
