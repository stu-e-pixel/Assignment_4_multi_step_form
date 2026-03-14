import { createBrowserRouter } from "react-router-dom";
import MultiStepForm from "../page/MultiStepForm";

export const Routes = createBrowserRouter([
  {
    path: "/",
    element: <MultiStepForm />,
  },
]);
