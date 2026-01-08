import { useEffect, useRef, useState } from "react";
import { fetchRadioStations } from "../utils/fetchRadio";
import { IRadio } from "../types/models/RadioType";

export const RadioPlayer = () => {
  const [stations, setStations] = useState<IRadio[]>([]);
  const [current, setCurrent] = useState<IRadio | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const getStations = async () => {
      const allStations = await fetchRadioStations();
      console.log("Alla stationer:", allStations);

      // Ta bort dubletter baserat på stationuuid
      const uniqueStationsMap: Record<string, IRadio> = {};
      allStations.forEach(station => {
        uniqueStationsMap[station.stationuuid] = station;
      });

      // Filtrera relevanta stationer (utan P4)
      const relevantKeywords = [
        "nrj", "bandit", "p3", "star fm", "soul", "rix fm", "vinyl fm"
      ];

      let filteredStations = Object.values(uniqueStationsMap).filter(station =>
        relevantKeywords.some(keyword =>
          station.name.toLowerCase().includes(keyword)
        )
      );

      

      filteredStations = [...filteredStations].sort(() => Math.random() - 0.5)  ;

      setStations(filteredStations);
      setCurrent(filteredStations[0] || null);
    };

    getStations();
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = 200; // px per klick
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  if (!current) return <p className="quicksand-font">Laddar radio…</p>;

  return (
    <div className="flex flex-col justify-center items-center mb-6">
      <section className="flex justify-center items-center mb-4">
        <p className="parisienne-regular tracking-widest text-slate-900">
          97% städar bättre med musik
        </p>
      </section>

      <div className="flex flex-col bg-red-900 shadow-md text-gray-100 justify-center items-center p-4 border-2 w-full md:max-w-[70rem] border-gray-300 rounded-lg radio-player">
        <div className="relative w-full">
          {stations.length === 0 && <p className="quicksand-font">Inga stationer hittades</p>}

          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black text-white p-2 rounded-full"
          >
            ◀
          </button>

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto px-10 py-2 scroll-smooth"
          >
            {stations.map((station, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-2 w-32 h-18 justify-between"
              >
                <span className="text-center quicksand-font text-sm">{station.name}</span>
                <button
                  className="px-2 py-1 bg-slate-900 hover:bg-slate-600 text-white rounded"
                  onClick={() => setCurrent(station)}
                >
                  Välj
                </button>
              </div>
            ))}

            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black text-gray-100 p-2 rounded-full"
            >
              ▶
            </button>
          </div>
        </div>

        <div>
          {current && (
            <div className="flex-col quicksand-font m-4">
              <p className="mb-1">
                <span className="font-bold">Nu spelar:</span> {current.name}
              </p>
              <audio controls src={current.url}>
                Din browser stödjer inte audio-elementet.
              </audio>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default RadioPlayer;