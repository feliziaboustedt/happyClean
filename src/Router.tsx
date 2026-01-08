import { createBrowserRouter } from "react-router-dom";
import { Layout } from "./Pages/Layout";
import { Home } from "./Pages/Home";
import { CleaningPage } from "./Pages/CleaningPage";
import { HouseholdTips } from "./Pages/HouseholdTips";
import { BubblePopCleaningGame } from "./Components/BubblePopCleaningGame";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/create-cleaning-routine",
        element: <CleaningPage />,
      },
      {
        path: "household-tips",
        element: <HouseholdTips />,
      },
      {
        path: "/cleaning-game",
        element: <BubblePopCleaningGame />,
      }
    ],
  },
]);