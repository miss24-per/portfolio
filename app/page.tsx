import Header from "../components/Header";
import Hero from "../components/Hero";
import Philosophy from "../components/Philosophy";
import World from "../components/World";
import FeaturedProjects from "../components/FeaturedProjects";
import Journey from "../components/Journey";
import Notes from "../components/Notes";
import Closing from "../components/Closing";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Philosophy />
        <World />
        <FeaturedProjects />
        <Journey />
        <Notes />
      </main>
      <Closing />
    </>
  );
}