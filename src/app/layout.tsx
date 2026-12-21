import type { ReactNode } from "react";
import { Providers } from "./providers";
import "./globals.css";

export const metadata = { title: "Product starter" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-stone-100 text-stone-950 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
