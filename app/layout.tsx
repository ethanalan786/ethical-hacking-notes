import type { Metadata } from "next";
import { Fredoka, Inter, JetBrains_Mono, Nunito } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });

export const metadata: Metadata = {
  title: "Ethical Hacking Notes | Study Notes",
  description:
    "Clean, structured study notes covering the five phases of ethical hacking and a deep dive into passive reconnaissance (OSINT).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${mono.variable} ${fredoka.variable} ${nunito.variable}`}
    >
      <body className="font-sans antialiased bg-bg text-slate-100">
        {children}
      </body>
    </html>
  );
}
