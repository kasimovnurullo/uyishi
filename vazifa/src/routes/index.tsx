import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import AppWrapperLayout from "../layouts/AppWrapperLayout";
import DashboardPage from "../pages/DashboardPage";
import { SIgnInPage } from "../pages/SIgnInPage";
import { SIgnUpPage } from "../pages/SIgnUpPage";


export const routes = createBrowserRouter([
  {
    path: "/",
    element: <AppWrapperLayout />,
    children: [
      {
        element: <RootLayout />,
        children: [
          {
            index: true,
            element: <DashboardPage />,
          },
        ],
      },
      {
        path: "sign-in",
        element: <SIgnInPage />,
      },
      {
        path: "sign-up",
        element:<SIgnUpPage/>,
      },
    ],
  },
]);
