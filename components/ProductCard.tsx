import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

export type ProductCardProps = {
  title: string;
  description: string;
  imageUrl: string;
};

export function ProductCard(props: ProductCardProps) {
  return (
    <Card className="relative flex w-full h-full flex-col pt-0">
      <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
      <img
        src={props.imageUrl}
        alt="Product cover"
        className="relative z-20 aspect-video w-full object-cover rounded-t-lg"
      />
      <CardHeader className="flex-1">
        <CardTitle>
          {props.title}
        </CardTitle>
        <CardDescription>{props.description}</CardDescription>
      </CardHeader>
    </Card>
  );
}
