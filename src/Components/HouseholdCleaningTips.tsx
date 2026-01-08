import type { HousemadeTip } from "../types/models/Routine";

export type HouseholdCleaningTipsProps = {
    tips: HousemadeTip[];
}   

export const HouseholdCleaningTips = ({tips}: HouseholdCleaningTipsProps) => {

    return (
        <div className="p-6  min-h-screen quicksand-font">
        <div className="grid md:grid-cols-2 gap-6 ">
        <h2 className="text-3xl font-bold mb-6 col-span-full text-center">Förhöj städningen med effektiva städtips</h2>
            {tips.map((tip, index) => (
                <div key={index} className="border rounded-md shadow-md overflow-hidden bg-white mb-6">
                    <img src={tip.imgUrl} alt={tip.title} className="w-full h-48 object-cover"/>
                    <div className="p-4">
                        <h3 className="text-xl font-bold mb-2">{tip.title}</h3>
                        <p className="text-gray-700">{tip.description}</p>
                    </div>
                </div>
            ))} 
        </div>
    
        </div>
    )
}