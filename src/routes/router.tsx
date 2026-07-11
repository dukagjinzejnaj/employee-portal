import { createHashRouter } from "react-router";

// Protected Route
import ProtectedRoute from "@/routes/protectedRoute";

// Pages
import App from "@/App";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Team from "@/pages/Team";
import Jobs from "@/pages/Jobs";
import News from "@/pages/News";
import Profile from "@/pages/Profile";
import ServiceDesk from "@/pages/ServiceDesk";
import Absence from "@/pages/Absence";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";

const router = createHashRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "*",
    element: <NotFound />
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <App />
      },
      {
        path: "/dashboard",
        element: <Dashboard />
      },
      {
        path: "/team",
        element: <Team />
      },
      {
        path: "/jobs",
        element: <Jobs />
      },
      {
        path: "/news",
        element: <News />
      },
      {
        path: "/profile",
        element: <Profile />
      },
      {
        path: "/service-desk",
        element: <ServiceDesk />
      },
      {
        path: "/absence",
        element: <Absence />
      },
      {
        path: "/contact",
        element: <Contact />
      }
    ]
  }
]);

export default router;