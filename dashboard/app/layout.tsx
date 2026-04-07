import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "InspectPilot",
  description: "AI-assisted drone inspection dashboard",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
