import type { TaskType } from "../types/models/Routine";

export interface ICleaningTemplate {
    name: string;
    tasks: TaskType[];
}

export const cleaningTemplates : ICleaningTemplate[] = [    
  {name: "Välj Städmall", tasks: []},
    {
     name: "Daglig städning 15 min",
    tasks: [
      { taskName: "Plocka undan i vardagsrummet", time: 5 },
      { taskName: "Torka av köksytor", time: 5 },
      { taskName: "Snabb dammsugning", time: 5 },
    ],
  },
  {
    name: "Kök 15 min",
    tasks: [
        { taskName: "Töm diskmaskin", time: 3 },
        { taskName: "Fyll diskmaskin", time: 4 },
      { taskName: "Töm diskhon", time: 2 },
      { taskName: "Torka av arbetsytor", time: 4 },
      { taskName: "Sopa golvet", time: 2 },
    ],
  },
  {
    name: "Helgstädning 30 min",
    tasks: [
      { taskName: "Dammsug hela hemmet", time: 10 },
      { taskName: "Rengör badrum", time: 10 },
      { taskName: "Moppa golven", time: 10 },
    ],
  },]
    