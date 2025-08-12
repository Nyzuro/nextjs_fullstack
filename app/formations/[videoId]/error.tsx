"use client";

import { Alert, AlertTitle } from "@/components/ui/alert";
import { TriangleAlert } from "lucide-react";

export default function Error() {
	return (
		<Alert className="bg-red-50">
			<TriangleAlert size={16} />
			<AlertTitle>Unexpected error in our beautiful application</AlertTitle>
		</Alert>
	);
}
