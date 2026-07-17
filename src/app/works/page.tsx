import Link from "next/link";
import todo from "@/app/assets/images/todo.png";
import iran from "@/app/assets/images/iran.png";
import SectionHeader from "@/app/components/SectionHeader";
import WorkCard from "@/app/components/WorkCard";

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
        <SectionHeader title="Personal works" />

        <div className="flex justify-between mt-7">
          {personalWorks.map((work) => (
            <WorkCard
              key={work.title}
              src={work.src}
              alt={work.alt}
              href={work.href}
              title={work.title}
              desc={work.desc}
            />
          ))}
        </div>
      </section>

      <section className="mt-10">
        <SectionHeader title="Team works" />
        <p className="text-sm ml-9">I have been working for almost 2 year with Tosee Saman IT team.</p>
        <Link className="text-custom-blue text-sm ml-9 underline" href="https://ts.co.ir">ts.co.ir</Link>
      </section>
    </>
  );
}
