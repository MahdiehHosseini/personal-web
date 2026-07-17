import Image from "next/image";
import circle from "@/app/assets/images/circle.png";

export default function CircleLabel({ title }: { title: string }) {
  return (
    <>
      <Image unoptimized width={50} height={50} src={circle} alt="circle" />
      <p className="text-lg -ml-5 -mt-1">{title}</p>
    </>
  );
}
