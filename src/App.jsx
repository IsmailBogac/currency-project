import { createBrowserRouter, RouterProvider } from "react-router-dom";
import NavbarLayout from "./layout/NavbarLayout";
import Home from "./pages/Home";
import News from "./pages/News";
import Markets from "./pages/Markets";
import Analysis from "./pages/Analysis";
import "./App.css" ;

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <NavbarLayout />,
      children: [
        { path: "/", element: <Home /> },
        { path: "/news", element: <News /> },
        { path: "/markets", element: <Markets /> },
        { path: "/analysis", element: <Analysis /> },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
