import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tirth Patel — Full-stack developer",
  description: "Portfolio of Tirth Patel, a Mathematics and Computing student at BIT Mesra building full-stack applications and reliable backend systems.",
  openGraph: { title: "Tirth Patel — Full-stack developer", description: "Selected projects, engineering and contact.", type: "website" }
};
export const viewport: Viewport = { themeColor: "#090a0d" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
