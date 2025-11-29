import "./App.css";
import Login from "./components/Login";
// import UserContext from "./context/UserContext";
import UserContextProvider from "./context/UserContextProvider";
import Profile from "./components/Profile";
import { useState } from "react";

function App() {
  return (
    <UserContextProvider>
      <Login />
      <Profile />
    </UserContextProvider>
  );
}

export default App;
