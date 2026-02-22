import { createBrowserRouter } from "react-router-dom"
import App from "./App"
import Home from "./pages/Home.tsx"
import About from "./pages/About.tsx"
import NotFound from "./pages/NotFound.tsx"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> }
    ]
  }
])
