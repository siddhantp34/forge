import type { Metadata } from "next";
import { DM_Sans, Lora } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300","400", "500", "600"],
  style: ["normal", "italic"],  
  variable: "--font-sans",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Forge - AI App Builder",
  description: "Forge - AI App Builder",
  icons:{
    icon: "/logo-short.jpeg",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
    <html
      lang="en" suppressHydrationWarning>
      <body className={`${lora.variable} ${dmSans.variable}  font-sans`}>
        
        <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >

          <Header />
          <main>{children}</main>

          <Toaster richColors/>
       
        </ThemeProvider>
        </body>
    </html>
    </ClerkProvider>
  );
}
