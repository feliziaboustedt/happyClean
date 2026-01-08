import type { HousemadeTip } from "../types/models/Routine";
declare module "*.jpg";
declare module "*.webp";
import image1 from "../assets/bikarbonat.jpg";
import image2 from "../assets/image-7639670.webp";
import image3 from "../assets/1_clanek_uvodni_jak_na_cisteni_zrcadla.jpg";
import image4 from "../assets/Screenshot 2025-12-30 at 12.41.49.png"; 

export const HouseholdCleaningList: HousemadeTip[] = [
    {   
        imgUrl: image1,
        title: "Använd naturliga rengöringsmedel",
        description: "Citronsaft och bakpulver är effektiva och miljövänliga alternativ till kemiska rengöringsmedel."
    },
    {
        imgUrl: image2,
        title: "Rengör från topp till botten",
        description: "Börja alltid med att rengöra högre ytor för att undvika att smuts faller ner på redan rengjorda områden."
    },
    {
        imgUrl: image3,
        title: "Använd mikrofiberdukar",
        description: "Mikrofiberdukar är utmärkta för att fånga upp damm och smuts utan att behöva använda mycket rengöringsmedel."
    },
    {
        imgUrl: image4,
        title: "Planera din städning",
        description: "Skapa en städrutin eller lista för att hålla dig organiserad och effektiv under städningen."
    },
];

export default HouseholdCleaningList;