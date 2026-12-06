import type { Metadata } from "next";
import "./globals.css";
import { AuthGuard } from "@/components/auth/auth-guard";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "Lingo — Break language barriers with Lingo",
  description:
    "Translate, communicate and connect — effortlessly. Powered by advanced AI, Lingo helps you understand the world, one language at a time.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#F7F3EC] text-[#251F1A] font-sans selection:bg-[#EBE3D5] selection:text-[#251F1A]">
        <AuthGuard>{children}</AuthGuard>
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}

