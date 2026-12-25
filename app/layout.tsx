import "@/app/styles/global.css";
import { AnimatedPageTransition } from "@/components/animated-page-transition";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import ThemeProvider from "@/components/theme-provider";
import AnimatedGridPattern from "@/components/ui/animated-grid-pattern";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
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
          <div className="flex flex-col min-h-screen bg-background/80 backdrop-blur-sm">
            <AnimatedGridPattern
              numSquares={30}
              maxOpacity={0.1}
              duration={3}
              className={cn(
                "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
                "motion-reduce:hidden inset-x-0 inset-y-[-10%] h-[100%] skew-y-12"
              )}
            />
            <Navbar />
            <main className="relative flex-grow">
              <AnimatedPageTransition>{children}</AnimatedPageTransition>
            </main>
            <Footer />
            <Toaster />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
