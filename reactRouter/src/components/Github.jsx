import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";

function Github() {
    const data=useLoaderData();
    
//   const [data, setData] = useState({});
//   useEffect(() => {
//     fetch("https://api.github.com/users/shaikawez59")
//       .then((res) => {
//         return res.json();
//       })
//       .then((data) => {
//         setData(data);
//       });
//   }, []);
  return (
    <div>
      <h1>{data.name}</h1>
      <h3>{data.bio}</h3>
      <img src={data.avatar_url} alt="awez image" />
    </div>
  );
}

export default Github;
export const githubInfoLoader = async () => {
  const res = await fetch("https://api.github.com/users/shaikawez59");
  const data = await res.json();
  return data;
};
