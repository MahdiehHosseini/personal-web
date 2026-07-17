import Image, { StaticImageData } from "next/image";

export default function SkillIcon({
  src,
  alt,
  label,
  className,
}: {
  src: StaticImageData;
  alt: string;
  label: string;
  className: string;
}) {
  return (
    <div className="flex flex-col items-center w-1/4">
      <Image unoptimized width={47} height={47} src={src} alt={alt} />
      <p className={className}>{label}</p>
    </div>
  );
}
