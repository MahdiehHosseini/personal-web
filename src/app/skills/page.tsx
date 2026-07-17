import html from "@/app/assets/images/html.png";
import css from "@/app/assets/images/css.png";
import js from "@/app/assets/images/js.png";
import react from "@/app/assets/images/react.png";
import ts from "@/app/assets/images/ts.png";
import tailwind from "@/app/assets/images/tailwind.png";
import next from "@/app/assets/images/next.png";
import redux from "@/app/assets/images/redux.png";
import mui from "@/app/assets/images/mui.png";
import nuxt from "@/app/assets/images/nuxt.png";
import svelte from "@/app/assets/images/svelte.png";
import vue from "@/app/assets/images/vue.png";
import SectionHeader from "@/app/components/SectionHeader";
import SkillIcon from "@/app/components/SkillIcon";

const techSkills = [
  [
    { src: html, alt: "html", label: "Html", className: "text-xs mt-1.5 -ml-1" },
    { src: css, alt: "css", label: "Css", className: "text-xs mt-1.5 -ml-0.5" },
    { src: js, alt: "js", label: "javascript", className: "text-xs mt-1.5 -mr-0.5" },
  ],
  [
    { src: react, alt: "react", label: "react js", className: "text-xs mt-1.5 -ml-1" },
    { src: ts, alt: "ts", label: "typescript", className: "text-xs mt-1.5 -ml-0.5" },
    { src: tailwind, alt: "tailwind", label: "tailwind css", className: "text-xs mt-1.5 -mr-0.5" },
  ],
  [
    { src: next, alt: "next", label: "next js", className: "text-xs mt-1.5 -mr-0.5" },
    { src: redux, alt: "redux", label: "redux toolkit", className: "text-xs mt-1.5" },
    { src: mui, alt: "mui", label: "material ui", className: "text-xs mt-1.5 -mr-0.5" },
  ],
  [
    { src: nuxt, alt: "nuxt", label: "nuxt js", className: "text-xs mt-1.5 -mr-0.5" },
    { src: vue, alt: "vue", label: "vue js", className: "text-xs mt-1.5" },
    { src: svelte, alt: "svelte", label: "svelte", className: "text-xs mt-1.5 -mr-0.5" },
  ],
];

const softSkills = [
  "problem solving",
  "team work",
  "responsibility",
  "self confidence",
  "time management",
  "accept criticism",
];

export default function Skills() {
  return (
    <>
      <section>
        <SectionHeader title="Technical skills" />

        {techSkills.map((row, i) => (
          <div
            key={i}
            className={i === 0 ? "mt-10" : i === 1 ? "my-10" : "mb-10"}
          >
            <span className="flex items-center justify-between">
              {row.map((skill) => (
                <SkillIcon
                  key={skill.alt}
                  src={skill.src}
                  alt={skill.alt}
                  label={skill.label}
                  className={skill.className}
                />
              ))}
            </span>
          </div>
        ))}
      </section>

      <section>
        <SectionHeader title="Soft skills" />
        <ul className="list-disc text-sm ml-14 font-medium">
          {softSkills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
