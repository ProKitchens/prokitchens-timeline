import Header from "./components/Header";
import Timeline from "./components/Timeline";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <Timeline />
      <Footer />
    </main>
  );
}
