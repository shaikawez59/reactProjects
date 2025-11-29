import "./App.css";
import { useState, useRef, useEffect, useCallback } from "react";

function App() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(8);
  const [numAllowed, setNumAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const passRef=useRef();

  const copyPassword=useCallback(() => { 
    window.navigator.clipboard.writeText(password);
    passRef.current?.select();
   },[password])

  const passwordGenerator = useCallback(() => {
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numAllowed) {
      str += "0123456789";
    }
    if (charAllowed) {
      str += "`~!@#$%^&*()-_+={}'|<>?/";
    }
    let pass="";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * str.length);
      pass += str[randomIndex];
    }
    setPassword(pass);
  }, [length, numAllowed, charAllowed, setPassword]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numAllowed, charAllowed, passwordGenerator]);

  return (
    <>
      <main>
        <div className="container">
          <h1>Password Generator</h1>
          <form>
            <input
            ref={passRef}
              type="text"
              readOnly={true}
              className="border"
              value={password}
            />
            <button type="button" onClick={copyPassword}>Copy</button>
            <label htmlFor="range">Length: {length}</label>
            <input
              type="range"
              min={8}
              max={30}
              id="range"
              value={length}
              onChange={(evt) => {
                setLength(Number(evt.target.value));
              }}
            />
            <label htmlFor="numbers">Include Numbers</label>
            <input
              type="checkbox"
              id="numbers"
              checked={numAllowed}
              onChange={(evt) => {
                setNumAllowed(evt.target.checked);
              }}
            />
            <label htmlFor="characters">Include Special Characters</label>
            <input
              type="checkbox"
              id="characters"
              checked={charAllowed}
              onChange={(evt) => {
                setCharAllowed(evt.target.checked);
              }}
            />
          </form>
        </div>
      </main>
    </>
  );
}

export default App;
