import Desktop from "@/components/Desktop";
import Dock from "@/components/Dock";
import TopBar from "@/components/TopBar";

export default function Home() {
  return (
    <main className="w-screen h-screen bg-ubuntu-bg">
      <TopBar/>
      <Dock/>
      <Desktop />
    </main>
  );
}
