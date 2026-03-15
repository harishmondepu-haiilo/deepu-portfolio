import type { Metadata } from "next";
import "./globals.css";
import EinsteinAnimation from "@/components/sections/EinsteinAnimation";

export const metadata: Metadata = {
  title: "Bindu Raavi | Salesforce Technical Lead",
  description: "Portfolio of Bindu Raavi, a Salesforce Technical Lead with 14 years of experience specializing in Salesforce Administration, Development, CPQ, Marketing Cloud, and Enterprise Integrations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=satoshi@400,500,700&display=swap" rel="stylesheet" />
      </head>
      <body
        className={`antialiased min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-salesforce/30`}
      >
        <EinsteinAnimation />
        {children}
      </body>
    </html>
  );
}
