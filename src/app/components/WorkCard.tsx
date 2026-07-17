import Image, { StaticImageData } from "next/image";

export default function WorkCard({
  src,
  alt,
  href,
  title,
  desc,
}: {
  src: StaticImageData;
  alt: string;
  href: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex flex-col items-center w-[45%]">
      <Image
        unoptimized
        className="rounded-xl border h-28 w-28"
        src={src}
        alt={alt}
        width={128}
        height={112}
      />
      <span className="text-center">
        <a href={href} className="text-sm text-custom-blue mb-0.5 mt-1.5">
          {title}
        </a>
        <p className="text-xs text-stone-600">{desc}</p>
      </span>
    </div>
  );
}
