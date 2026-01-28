import { createBrowserRouter } from "react-router-dom";
import Login from "../routes/login/Login";
import ViewList from "../routes/viewList/ViewList";
import AddTask from "../routes/addTask/AddTask";
import App from "../App";
import ProtectedRoute from "./protectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/tasks",
        element: <ViewList />,
      },
      {
        path: "/addTask",
        element: <AddTask />,
      },
    ]
  }
]);
