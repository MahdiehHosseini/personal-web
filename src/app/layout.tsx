import type { Metadata } from "next"
import localFont from "next/font/local";
import BackgroundCircle from "@/app/components/BackgroundCircle"
import Footer from "@/app/components/Footer"
import "./assets/styles/globals.css"

const courgette = localFont({
  src: "../public/fonts/Courgette-Regular.ttf",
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
        <BackgroundCircle />
        <Footer />
      </body>
    </html>
  );
}
