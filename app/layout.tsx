import "@/app/styles/global.css";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import ThemeProvider from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: {
    default: "Giulio Granata | Frontend Developer in Milan",
    template: "%s | Giulio Granata",
  },
  description:
    "Giulio Granata, frontend developer in Milan. Explore my work with Angular, React and Next.js across ecommerce and healthcare.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex min-h-screen flex-col">
            <a href="#content" className="sr-only focus:not-sr-only focus:p-3">
              Skip to content
            </a>
            <Navbar />
            <main
              id="content"
              tabIndex={-1}
              className="frame grow py-10 md:py-16 lg:py-20"
            >
              {children}
            </main>
            <Footer />
            <Toaster />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
