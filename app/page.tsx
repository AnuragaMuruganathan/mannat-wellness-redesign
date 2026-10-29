import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Locations } from "@/components/sections/Locations";
import { Programs } from "@/components/sections/Programs";
import { Experiences } from "@/components/sections/Experiences";
import { Team } from "@/components/sections/Team";
import { Story } from "@/components/sections/Story";
import { BookContact } from "@/components/sections/BookContact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Locations />
      <Programs />
      <Experiences />
      <Team />
      <Story />
      <BookContact />
    </>
  );
}
