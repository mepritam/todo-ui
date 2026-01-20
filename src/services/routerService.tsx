import { createBrowserRouter } from "react-router-dom";
import Login from "../routes/login/Login";
import ViewList from "../routes/viewList/ViewList";
import AddTask from "../routes/addTask/AddTask";
import App from "../App";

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
    path: "/tasks",
    element: <ViewList />,
  },
  {
    path: "/addTask",
    element: <AddTask />,
  },
]);
