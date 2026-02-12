import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

export const metadata: Metadata = {
  title: "Weavy Workflow Builder Clone",
  description: "Pixel-perfect Weavy.ai workflow builder clone with Trigger.dev-backed execution.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="min-h-screen bg-black text-white antialiased">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
