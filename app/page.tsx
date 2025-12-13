"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

const Page = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-4 sm:px-6 lg:px-8 overflow-hidden relative">
      <motion.div
        className="max-w-4xl w-full text-center space-y-8 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="space-y-4">
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wide border border-primary/20">
            Available for freelance work
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-heading font-bold tracking-tight text-foreground">
            I&apos;m{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-500 to-cyan-600">
              Giulio Granata
            </span>
          </h1>
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          A Senior Frontend Developer crafting{" "}
          <strong className="text-foreground font-semibold">
            pixel-perfect
          </strong>{" "}
          and{" "}
          <strong className="text-foreground font-semibold">performant</strong>{" "}
          web experiences with Next.js and React.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <Button
            asChild
            size="lg"
            className="rounded-full w-full sm:w-auto font-semibold text-md h-12 px-8"
            variant="glow"
          >
            <Link href="/contact">
              Let&apos;s Talk <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full w-full sm:w-auto font-medium text-md h-12 px-6 border-primary/20 hover:bg-primary/5"
          >
            <Link href="/about">View Work</Link>
          </Button>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="pt-12 flex justify-center gap-6 text-muted-foreground"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors transform hover:scale-110 duration-200"
          >
            <Github className="h-6 w-6" />
            <span className="sr-only">GitHub</span>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors transform hover:scale-110 duration-200"
          >
            <Linkedin className="h-6 w-6" />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a
            href="mailto:contact@example.com"
            className="hover:text-primary transition-colors transform hover:scale-110 duration-200"
          >
            <Mail className="h-6 w-6" />
            <span className="sr-only">Email</span>
          </a>
        </motion.div>
      </motion.div>

      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-3xl -z-10 opacity-20 pointer-events-none animate-pulse" />
    </div>
  );
};

export default Page;
