import { CreateCleaningRoutine } from "../Components/CreateCleaningRoutine"
import { RadioPlayer } from "../Components/Radio"

export const CleaningPage = () => {
return (
    <>
    <div className="min-h-screen bg-[#ffedd4] p-4 md:p-8 shadow-md">
        <RadioPlayer/>
        <CreateCleaningRoutine/>
    </div>
    </>
)
}