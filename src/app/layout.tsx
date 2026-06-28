import type { Metadata } from "next"
import bgCircle from "@/app/assets/images/bgCircle.png"
import Image from "next/image"
import { Courgette } from "next/font/google"
import "./assets/styles/globals.css"

const courgette = Courgette({
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mahdieh Hosseini",
  description: "A mid-level front end developer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`mx-8 mt-16 min-h-screen ${courgette.className}`}>
        {children}
        <Image
          src={bgCircle}
          alt="circle"
          width={350}
          height={350}
          className="absolute right-0.5 bottom-10"
        />
        <footer className="relative flex justify-center w-full">
          <p className="bg-stone-200 text-stone-500 bottom-0 fixed text-center py-2.5 px-12 text-xs rounded-full">
            designed &amp; programmed by me
          </p>
        </footer>
      </body>
    </html>
  );
}
