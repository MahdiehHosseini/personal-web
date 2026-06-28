import Image from "next/image";
import circle from "@/app/assets/images/circle.png";
import linkedin from "@/app/assets/images/linkedin.png";
import telegram from "@/app/assets/images/telegram.png";

export default function Contact() {
  return (
    <>
      <section>
        <div className="flex items-center">
          <Image unoptimized width={50} height={50} src={circle} alt="circle" />
          <p className="text-lg -ml-5 -mt-1">Social media accounts</p>
        </div>

        <span className="flex items-center ml-9 mt-1.5">
          <Image
            unoptimized
            width={30}
            height={30}
            src={linkedin}
            alt="linkedin logo"
          />
          <a
            href="https://www.linkedin.com/in/mahdieh-hosseini-b594b2262/"
            className="ml-1.5 text-base"
          >
            Mahdieh Hosseini
          </a>
        </span>

        <span className="flex items-center ml-9 mt-1">
          <Image
            unoptimized
            width={30}
            height={30}
            src={telegram}
            alt="telegram logo"
            className="-ml-0.5"
          />
          <a
            href="https://t.me/devel8mahi"
            className="ml-1 text-base"
          >
            @devel8mahi
          </a>
        </span>
      </section>

      <section className="mt-5">
        <div className="flex items-center">
          <Image unoptimized width={50} height={50} src={circle} alt="circle" />
          <p className="text-lg -ml-5 -mt-1">Email &amp; phone number</p>
        </div>

        <span className="flex items-center ml-9 mt-1.5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
            />
          </svg>
          <a
            href="mailto:mahdieh8hosseini@gmail.com"
            className="ml-1.5 text-base"
          >
            <u>mahdieh8hosseini@gmail.com</u>
          </a>
        </span>

        <span className="flex items-center ml-9 mt-1.5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
            />
          </svg>
          <a href="tel:+989211731190" className="ml-1 text-base">
            +98 9211731190
          </a>
        </span>
      </section>
    </>
  );
}
