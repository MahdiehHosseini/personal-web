import Link from "next/link";
import underline from "@/app/assets/images/underline.png";
import Image from "next/image";
import CircleLabel from "@/app/components/CircleLabel";

export default function Home() {
  return (
    <main>
      <div className="text-xl">
        <p>
          Hi! <br /> I&apos;m a front-end developer with the passion of learning
        </p>
      </div>

      <span className="flex justify-around my-8">
        <Link className="flex items-center" href="/skills">
          <CircleLabel title="Skills" />
        </Link>
        <Link className="flex items-center" href="/works">
          <CircleLabel title="Last works" />
        </Link>
      </span>

      <p className="text-base leading-5 z-20">
        My name is Mahdieh Hosseini and i&apos;m a self learned front-end
        developer. <br />
        I started my journey 2 years ago with love and honor. I&apos;ve been a
        Sampad student for last 6 years and i got graduated recently! <br />
        The 2 languages that i know well are English &amp; Persian. If for any
        reason you&apos;re willing to
        <Link href="/contact" className="ml-1.5 inline-block">
          <span className="text-custom-blue">contact with me</span>
          <Image
            unoptimized
            alt="underline"
            src={underline}
            width={100}
            height={100}
            className="-rotate-45 -mt-9"
          />
        </Link>
      </p>
    </main>
  );
}
