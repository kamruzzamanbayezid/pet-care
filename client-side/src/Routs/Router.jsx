import { createBrowserRouter, RouterProvider } from "react-router";
import Mainlayout from "../Layouts/Mainlayout";

let router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout />,
    children: [],
  },
]);

export default router;
