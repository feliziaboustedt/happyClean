import { RecensionSlider } from "../Components/RecensionSlider"
import "./Home.css"
import cleaningGameImg from "../assets/Screenshot 2025-12-30 at 13.08.33.png"

export const Home = () => {
return <>
<div className="flex flex-col gap-4 text-slate-800 quicksand-font">
<section className="w-full h-64 bg-[#ffedd4]  flex justify-center items-center flex-col gap-4 p-4 shadow-md">
<h2 className="flex text-2xl md:text-4xl">
  Välkommen till
  <span
    className="px-4 parisienne-regular shimmer-title"
    onAnimationEnd={(e) => e.currentTarget.classList.add("shimmer-done")}
  >
    happyClean
  </span>
  !
</h2>
    <h3 className="hidden md:block parisienne-regular tracking-wide">"Städa med musik gör det 97% enklare att få det gjort."</h3>
</section>
<section className="
  w-full mx-auto
  h-96 sm:h-[30rem]
  bg-[#fff9f0]
  flex flex-col md:flex-row
  items-center
  p-4
  gap-4 md:gap-0
  shadow-md
  justify-center
">
  <div className="flex flex-col gap-4 justify-center items-center w-[25rem] text-center">
    <p className="w-[70%] md:w-full">
      Testa vårt nya städspel och se hur roligt städning kan vara!
    </p>
    <button
      onClick={() => window.location.href="/cleaning-game"}
      className="bg-red-900 hover:bg-red-950 py-2 px-4 text-gray-100 rounded-md shadow-sm cursor-pointer"
    >
      Spela nu
    </button>
  </div>

  <a
    href="/cleaning-game"
    className="flex justify-center items-center w-[50%]md:w-[30%] transition h-64 md:h-full"
  >
    <img
      src={cleaningGameImg}
      alt="Städspelet"
      className="max-h-full max-w-full object-contain"
    />
  </a>
</section>
<RecensionSlider/>
</div>
</>
}