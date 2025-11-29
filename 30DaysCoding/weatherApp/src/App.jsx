import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [data, setData] = useState({});
  const handleBtn = (evt) => {
    if (evt.key === "Enter") {
      fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${"29cdc3859f4bda89b3a721724a6688c6"}&units=metric`
      )
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setData(data);
          console.log(data);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  return (
    <>
      <main>
        <div className="container">
          <input
            type="text"
            placeholder="Search..."
            value={input}
            onChange={(evt) => {
              setInput(evt.target.value);
            }}
            className="border"
            onKeyDown={handleBtn}
          />
          {data.main && (
            <>
              <h1>
                {data?.name},{data?.sys.country}
              </h1>
              <p>{data?.weather[0]?.description}</p>
              <p>
                {new Date()
                  .toLocaleString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    weekday: "long",
                  })
                  .replace(",", "")}
              </p>
            </>
          )}
        </div>
      </main>
    </>
  );
}

export default App;
