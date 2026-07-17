import { ReactNode } from "react";

export default function IconLink({
  icon,
  href,
  children,
  rowClassName = "flex items-center ml-9 mt-1.5",
  linkClassName = "ml-1.5 text-base",
}: {
  icon: ReactNode;
  href: string;
  children: ReactNode;
  rowClassName?: string;
  linkClassName?: string;
}) {
  return (
    <span className={rowClassName}>
      {icon}
      <a href={href} className={linkClassName}>
        {children}
      </a>
    </span>
  );
}
