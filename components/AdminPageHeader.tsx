import { LucideIcon, Plus } from "lucide-react";
import Link from "next/link";

type AdminPageHeaderProps = {
  title: string;
  description?: string;
  icon: LucideIcon;
  action?: {
    label: string;
    href: string;
  };
};

export default function AdminPageHeader({
  title,
  description,
  icon: Icon,
  action,
}: AdminPageHeaderProps) {
  return (
    <div className="flex items-center gap-4 border rounded-2xl p-5 w-full">
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-[#D2B15B] shrink-0">
          <Icon className="w-8 h-8 text-white" strokeWidth={1.8}></Icon>
        </div>

        <div className="min-w-0">
          <h1 className="text-md md:text-xl font-semibold text-black">
            {title}
          </h1>

          <p className="text-sm md:text-base text-muted-foreground">
            {description}
          </p>
        </div>
      </div>

      {action && (
        <Link href={action.href} className="shrink-0">
          <button className="bg-[#D2B15B] hover:bg-[#C19E4A] text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
            <Plus className="w-5 h-5 mr-2 inline-block" strokeWidth={1.8} />
            {action.label}
          </button>
        </Link>
      )}
    </div>
  );
}
