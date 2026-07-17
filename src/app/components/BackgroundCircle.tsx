import Image from "next/image";
import bgCircle from "@/app/assets/images/bgCircle.png";

export default function BackgroundCircle() {
  return (
    <Image
      src={bgCircle}
      alt="circle"
      width={350}
      height={350}
      className="absolute right-0.5 bottom-10"
    />
  );
}
