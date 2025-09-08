import { createBrowserRouter } from "react-router";
import RootLayout from "../RootLayout/RootLayout";
import Home from "../Pages/Home/Home";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Register";
import PrivateRoute from "../PrivateRoute/PrivateRoute";
import AddQuote from "../Pages/AddQuotes/AddQoutes";
import Quotes from "../Pages/Quotes/Quotes";
import AdminRoute from "../Pages/adminRoutes/AdminRoute";
import Pending from "../Pages/pending/Pending";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "login", Component: Login },
      { path: "register", Component: Register },
      {
        path: "add-quote",
        element: (
          <PrivateRoute>
            <AddQuote></AddQuote>
          </PrivateRoute>
        ),
      },
      { path: "quotes", Component: Quotes },
      {
        path: "pending",
        element: (
          <AdminRoute>
            <Pending></Pending>
          </AdminRoute>
        ),
      },
    ],
  },
]);
