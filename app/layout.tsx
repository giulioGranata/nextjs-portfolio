import "@/app/styles/global.css";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import ThemeProvider from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const serif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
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
        className={`${inter.variable} ${serif.variable} font-sans antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="mx-auto flex min-h-screen w-[90%] max-w-[1080px] flex-col">
            <a href="#content" className="sr-only focus:not-sr-only focus:py-3">
              Skip to content
            </a>
            <Navbar />
            <main id="content" tabIndex={-1} className="grow">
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
