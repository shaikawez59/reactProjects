import { useState } from "react";
import "./App.css";
import TransferList from "./components/TransferList";
import {items} from './data'

function App() {
  return (
    <>
      <TransferList initialItems={items}/>
    </>
  );
}

export default App;
