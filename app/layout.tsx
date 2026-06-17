import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "darkkick.com | Beauty scout cenowy",
  description:
    "Porównywarka cen kosmetyków w sklepach Rossmann, Hebe, Notino i innych.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[#FFFDF6] text-[#333333]">
        {children}
      </body>
    </html>
  );
}
