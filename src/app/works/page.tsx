import Image from "next/image";
import circle from "@/app/assets/images/circle.png";
import todo from "@/app/assets/images/todo.png";
import iran from "@/app/assets/images/iran.png";
import Link from "next/link";

const personalWorks = [
  {
    src: todo,
    alt: "todolist web",
    href: "https://the-todolist-app.netlify.app/",
    title: "todo-list app",
    desc: "A web app for recording your tasks, habits and even your goals!",
  },
  {
    src: iran,
    alt: "iran web",
    href: "https://irancountry.netlify.app/",
    title: "iran-country web",
    desc: "a web for knowing about iran's turist places in different categories.",
  },
];

export default function Works() {
  return (
    <>
      <section>
        <div className="flex items-center">
          <Image unoptimized width={50} height={50} src={circle} alt="circle" />
          <p className="text-lg -ml-5 -mt-1">Personal works</p>
        </div>

        <div className="flex justify-between mt-7">
          {personalWorks.map((work) => (
            <div
              key={work.title}
              className="flex flex-col items-center w-[45%]"
            >
              <Image
                unoptimized
                className="rounded-xl border h-28 w-28"
                src={work.src}
                alt={work.alt}
                width={128}
                height={112}
              />
              <span className="text-center">
                <a
                  href={work.href}
                  className="text-sm text-custom-blue mb-0.5 mt-1.5"
                >
                  {work.title}
                </a>
                <p className="text-xs text-stone-600">{work.desc}</p>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-center">
          <Image unoptimized width={50} height={50} src={circle} alt="circle" />
          <p className="text-lg -ml-5 -mt-1">Team works</p>
        </div>
        <p className="text-sm ml-9">I have been working for almost 2 year with Tosee Saman IT team.</p>
        <Link className="text-custom-blue text-sm ml-9 underline" href="https://ts.co.ir">ts.co.ir</Link>
      </section>
    </>
  );
}
