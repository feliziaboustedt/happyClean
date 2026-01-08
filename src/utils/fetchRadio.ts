import { IRadio } from "../types/models/RadioType";

// Enkel fetch-funktion som hämtar stationer från Radio-browser API
export const fetchRadioStations = async (): Promise<IRadio[]> => {
  try {
    const response = await fetch(`https://de1.api.radio-browser.info/json/stations/bylanguage/swedish`);
    if (!response.ok) throw new Error("Radio fetch failed");
    const data: IRadio[] = await response.json();
    return data;
  } catch (error) {
    console.error("Radio error:", error);
    return [];
  }
};


