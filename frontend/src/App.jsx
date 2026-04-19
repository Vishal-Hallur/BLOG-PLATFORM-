import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Splash from "./pages/Splash";

function App() {
  const token = localStorage.getItem("token");

  // 🔥 NEW: splash control
  const [showSplash, setShowSplash] = useState(true);

  // 🔥 navigation state
  const [page, setPage] = useState("home");

  // 🔥 SPLASH TIMER
  useEffect(() => {
    setTimeout(() => {
      setShowSplash(false);
    }, 2000); // 2 sec
  }, []);

  // 🔥 SHOW SPLASH FIRST
  if (showSplash) {
    return <Splash />;
  }

  // 🔥 IF NOT LOGGED IN
  if (!token) {
    return (
      <>
        <Login />
        <Signup />
      </>
    );
  }

  // 🔥 MAIN APP
  return (
    <div>

      {/* NAVBAR */}
      <div className="navbar">
        <div className="logo">VISHAL STUDIO</div>

        <div className="nav-buttons">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("profile")}>Profile</button>

          <button
            onClick={() => {
              localStorage.removeItem("token");
              window.location.reload();
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* PAGE SWITCH */}
      {page === "home" ? <Home /> : <Profile />}

    </div>
  );
}

export default App;