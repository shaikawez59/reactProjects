import React from "react";
import { useContext } from "react";
import UserContext from "../context/UserContext";
import { useState } from "react";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setUser } = useContext(UserContext);

  function handleSubmit(evt) {
    evt.preventDefault();
    setUser({ username, password });
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username</label>
        <input
        className="border"
          type="text"
          id="username"
          value={username}
          onChange={(evt) => {
            setUsername(evt.target.value);
          }}
        />
        <label htmlFor="password">Password</label>
        <input
        className="border"
          type="password"
          id="password"
          value={password}
          onChange={(evt) => {
            setPassword(evt.target.value);
          }}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
