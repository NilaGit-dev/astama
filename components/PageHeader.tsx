type PageHeaderProps = {
  title: string;
  subtitle: string;
};

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="flex flex-col items-center bg-gray-100 mb-2 py-5 rounded-lg gap-2 text-center">
      <h1 className="text-xl font-semibold text-black">{title}</h1>
      <p className="text-muted-foreground text-xs max-w-3xl">{subtitle}</p>
    </div>
  );
}
