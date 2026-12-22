import Header from "../components/Header";
import Hero from "../components/Hero";
import Philosophy from "../components/Philosophy";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Philosophy />
      </main>
    </>
  );
}