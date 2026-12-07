import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GraphQLProvider } from "../lib/apollo-provider";
import "./style.css";

export const metadata: Metadata = { title: "مكتبتي" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body><GraphQLProvider>{children}</GraphQLProvider></body>
    </html>
  );
}
