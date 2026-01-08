import { Navigation } from "./Navigation"

export const Header = () => {
    return(<>
    <header className=" bg-red-800 text-yellow-50 flex justify-between items-center h-32 p-8 rounded-b-xl">
        <Navigation/>   
    </header>
    </>)
}