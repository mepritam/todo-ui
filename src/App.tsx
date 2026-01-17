import { useEffect } from "react";
import { useAppContext } from "./routes/contextConfig";

function App() {
  const { user, setUser } = useAppContext();

  useEffect(() => {
    // check if user is available or not
    // if not then redirect to login page
    console.log('User', user)
    if (!user?.username) {
      window.location.href = "/login";
    }
  }, []);

  return (
    <>
      <h1>Hello {user?.username}</h1>
    </>
  )
}

export default App
