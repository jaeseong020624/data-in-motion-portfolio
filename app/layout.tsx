import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Data in Motion — 빅데이터 포트폴리오",
  description: "데이터 분석, 머신러닝, 컴퓨터 비전 프로젝트를 담은 빅데이터 응용학과 학생 포트폴리오입니다.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
