import Link from "next/link";
import { Button } from "./ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Pen, Trash } from "lucide-react";

export type ValueCardProps = {
  id: string | number;
  title: string;
  description: string;
  showAction?: boolean;
  editUrl?: string;
  deleteAction?: (formData: FormData) => Promise<void>;
};

export function ValueCard({
  id,
  title,
  description,
  showAction = false,
  editUrl,
  deleteAction,
}: ValueCardProps) {
  return (
    <Card className="relative flex w-full h-full flex-col pt-0">
      <CardHeader className="flex-1 p-5">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      {showAction && (
        <CardFooter className="flex gap-2 justify-end">
          {editUrl && (
            <Button variant="outline">
              <Pen className="h-4 w-4" />
              <Link href={editUrl}>Edit</Link>
            </Button>
          )}
          {deleteAction && (
            <form action={deleteAction}>
              <input type="hidden" name="id" value={id} />
              <Button type="submit" variant="destructive">
                <Trash className="h-4 w-4" />
                Delete
              </Button>
            </form>
          )}
        </CardFooter>
      )}
    </Card>
  );
}
