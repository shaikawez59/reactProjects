import React from "react";
import UserContext from "../context/UserContext";
import { useContext } from "react";

function Profile() {
  const { user } = useContext(UserContext);
  if (user) {
    return <div>{user.username}</div>;
  } else {
    return <div>Please login again</div>;
  }
}

export default Profile;
