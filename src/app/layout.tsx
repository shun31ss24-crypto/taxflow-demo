import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { DemoProvider } from "@/components/demo/DemoProvider";
import { Toaster } from "@/components/ui/sonner";
import { Sidebar } from "@/components/layout/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TaxFlow - デモ",
  description: "税理士事務所の月次業務を、LINEで完結させる進捗管理SaaS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="h-full flex bg-slate-50">
        <DemoProvider>
          <Sidebar />
          <main className="flex-1 min-w-0 flex flex-col overflow-hidden">
            {children}
          </main>
          <Toaster position="top-center" richColors />
        </DemoProvider>
      </body>
    </html>
  );
}
