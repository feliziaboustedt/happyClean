import { useState } from "react";
import type { TaskType } from "../types/models/Routine";
import TaskTimer from "./TaskTimer";
import { CleaningTemplate } from "./CleaningTemplate";
import { cleaningTemplates } from "../helpers/CleaningTemplates";

export const CreateCleaningRoutine = () => {
    const [taskName, setTaskName] = useState("");
    const [timeEst, setTimeEst] = useState("");
    const [tasks, setTasks] = useState<TaskType[]>(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
    });

    //Lägg till en uppgift 
    const addTask = () => {
    if (!taskName || !timeEst) return; // lite säkrare
    const newTask: TaskType = { taskName, time: parseInt(timeEst) };

    //lägg till i lista och spara i localstorage
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));

    setTaskName("");
    setTimeEst("");
    console.log("sparade uppgift");
    };

    //Ta bort uppgift
    const removeTask = (removeTask: number) => {
        const updatedTasks = tasks.filter((_, i) => i !== removeTask);
        setTasks(updatedTasks);
        localStorage.setItem("tasks", JSON.stringify(updatedTasks));
        
        console.log("Ta bort knapp fungerade");
    }

    //Räkna total tidsestimering
    const timer = tasks.reduce((total, task) => total + task.time, 0);

    //Rensa alla uppgifter
    const clearAll = () => {
        setTasks([]);
        localStorage.removeItem("tasks");
    }

    return(
   
        <div className=" flex justify-center items-center quicksand-font">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:gap-6 lg:gap-8  w-full sm:w-[50rem]">
        <div className="flex justify-center items-center">
        <div className="w-80 p-4 border rounded-md shadow-md bg-slate-50 text-slate-800">
            <h2 className="text-2xl font-bold mb-4">Skapa ny städrutin</h2>
            <section className="flex flex-col gap-2" >
                <div className="flex flex-col gap-2">
                    <label className="block mb-1 font-medium" htmlFor="routineName">Uppgift:</label>
                    <input className="w-full border border-slate-300 rounded-md p-2" value={taskName} type="text" id="routineName" name="routineName" placeholder="Ange Uppgift" onChange={(e) => setTaskName(e.target.value)}/> 
               </div>
               <div>
                    <label className="block mb-1 font-medium" htmlFor="routineDescription">Tidsestimering:</label>
                    <input className="w-full border border-slate-300 rounded-md p-2" type="number" value={timeEst} placeholder="Tidsestimera din uppgift" onChange={(e) => setTimeEst(e.target.value)} />
                </div>
                {/* Välj från en färdig mall */}
                <div className="flex flex-col">
                    <label className="text-slate-800 block mb-1 font-medium">Välj en färdig städmall:</label>
                        <CleaningTemplate
                            templates={cleaningTemplates} onSelectTemplate={(template) => {
                                // Lägg till mallens uppgifter till den nuvarande listan
                                const updatedTasks = [...tasks, ...template.tasks];
                                setTasks(updatedTasks);
                                localStorage.setItem("tasks", JSON.stringify(updatedTasks));
                            }}
                />
                </div>
                <button className="bg-red-900 hover:bg-red-950 text-gray-50 font-semibold py-2 px-4 rounded-md" onClick={addTask}>Lägg Till</button>
                <button className="bg-red-900 text-gray-50 font-semibold py-2 px-4 rounded-md hover:bg-red-950 " onClick={clearAll}>Rensa Lista</button>
            </section>

            {/* Sektion 2 med Uppgifter och Timer */}
            
          {tasks.length > 0 && (  
              <div>
            <div className="mt-6 text-slate-800 border rounded-md p-6" >
                <h3 className="text-xl font-bold mb-2">Städuppgifter:</h3>
                <ul className="list-none">
                        {tasks.map((task, index) => (
                            <li key={index} className="task-row flex justify-between items-center gap-2 m-2">
                        <span className="w-28 text-left capitalize mb-1">{task.taskName}</span>
                        <span className="w-20 text-right">{task.time} min</span>
                        <button className=" bg-red-900 hover:bg-red-950 w-8 h-8 text-gray-50 font-bold rounded-full" aria-label="remove-task" onClick={() => removeTask(index)}>x</button>
                        </li>
                    ))}
                </ul>
                <div>
                <h3 className="text-lg  ">Total Städtid: <span className="quicksand-bold">{timer} minuter</span></h3>
                </div>
            </div>
        </div>)}
        </div>
    </div>
    
    <div className="flex justify-center items-center">
            <TaskTimer tasks={tasks} />
            </div>
            </div>
    </div>
        
    )
}   


