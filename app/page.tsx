import {About} from "@/app/sections/about";
import {Header} from "@/app/components/header/header";

export default function Home() {
  return (
    <div className="flex flex-row w-[100%] h-[100%]">
        <Header/>
        <About/>
    </div>
  );
}
