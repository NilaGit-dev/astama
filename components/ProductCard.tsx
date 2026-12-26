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

export type ProductCardProps = {
  id: string | number;
  title: string;
  description: string;
  imageUrl: string;
  showAction?: boolean;
  editUrl?: string;
  deleteAction?: (formData: FormData) => Promise<void>;
};

export function ProductCard({
  id,
  title,
  description,
  imageUrl,
  showAction = false,
  editUrl,
  deleteAction,
}: ProductCardProps) {
  return (
    <Card className="relative flex w-full h-full flex-col pt-0">
      <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
      <img
        src={imageUrl}
        alt={title}
        className="relative z-20 aspect-video w-full object-cover rounded-t-lg"
      />
      <CardHeader className="flex-1">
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
