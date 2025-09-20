import React from "react"
import ReactDOM from "react-dom/client"
import { createBrowserRouter, RouterProvider } from "react-router"
import HomePage from "./pages/HomePage"
import InternshipPage from "./pages/InternshipPage"
import "./index.css"

const router = createBrowserRouter([
  {
    path: "/",
    element:<HomePage/>,
   
  },
  {
    path: "/internships",
    element: <InternshipPage />,
  },
])

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
