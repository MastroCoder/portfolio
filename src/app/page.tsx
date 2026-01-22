"use client";

import AboutMe from "@/components/Education";
import Hero from "@/components/Hero";
import SectionLayout from "@/components/SectionLayout/layout";
import { HeroUIProvider } from "@heroui/react";

export default function Home() {
  return (
    <>
      <HeroUIProvider>
        <main className="min-h-screen min-w-full flex flex-col justify-center items-center">
          <Hero />
          <div className="space-y-5 z-10">
            <SectionLayout>
              <AboutMe/>
            </SectionLayout>
          </div>
        </main>
      </HeroUIProvider>
    </>
  );
}