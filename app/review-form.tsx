"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { addReviewAction } from "./review-action";

export const ReviewForm = () => {
	return (
		<form className="flex flex-col gap-4" action={addReviewAction}>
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
	);
};
