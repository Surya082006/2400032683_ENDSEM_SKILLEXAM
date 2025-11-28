import React, { useState } from "react";
import HomePage from "./HomePage";
import LoginPage from "./LoginPage";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div>
      <h2>Reusable UI Component Library </h2>

      <button onClick={() => setPage("home")}>Home</button>
      <button onClick={() => setPage("login")}>Login</button>

      {page === "home" && <HomePage />}
      {page === "login" && <LoginPage />}
    </div>
  );
}

export default App;
