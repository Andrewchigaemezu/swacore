import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayer from "./pages/RootLayer";
import FrontPage from "./pages/FrontPage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayer />,
    children: [
      { index: true, element: <FrontPage /> },
      { path: "/about", element: <AboutPage /> },
      { path: "/services", element: <ServicesPage /> },
    ],
  },
]);
function App() {
  return <RouterProvider router={router}></RouterProvider>;
}

export default App;
