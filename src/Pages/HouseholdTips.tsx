import { HouseholdCleaningTips } from "../Components/HouseholdCleaningTips"
import { HouseholdCleaningList } from "../helpers/HouseholdCleaningList"

export const HouseholdTips = () => {
    return (
        <>
        <div className="
        min-h-screen bg-[#ffedd4] p-4 md:p-8 shadow-md">
            <section className="flex justify-center items-center"><p>Hushållstips för en renare vardag</p></section>
            <HouseholdCleaningTips tips={HouseholdCleaningList}/>
        </div>
        </>
    )
}