import { useEffect } from "react";
import { useAppContext } from "./routes/contextConfig";
import { useNavigate } from "react-router-dom";

function App() {
  const { user } = useAppContext();
  const navigate = useNavigate();

  useEffect(() => {
    // check if user is available or not
    // if not then redirect to login page
    console.log('User', user)
    if (!user?.username) {
      navigate("/login");
    }
    else {
      navigate("/tasks");
    }
  }, []);

  return (
    <>
      <h1>Hello {user?.username}</h1>
    </>
  )
}

export default App
