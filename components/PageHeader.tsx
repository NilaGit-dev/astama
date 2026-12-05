
import Image from "next/image";

type PageHeaderProps = {
  title: string;
  subtitle: string;
  image: string;
};

export default function PageHeader({
  title,
  subtitle,
  image,
}: PageHeaderProps) {
  return (
    <section className="relative min-h-[180px] md:min-h-[180px] flex items-center overflow-hidden mb-2">

      {/* Background Image */}
      <Image
        src={image}
        alt={title}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-10 py-10">

        <div className="max-w-2xl text-left">

          <h1 className="text-2xl md:text-4xl font-bold text-white mb-3">
            {title}
          </h1>

          <p className="text-gray-200 text-sm md:text-base leading-relaxed">
            {subtitle}
          </p>

        </div>

      </div>
    </section>
  );
}
