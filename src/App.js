import React from "react";
import { createRoot } from "react-dom/client";
import Header from "./component/Header";
import Body from "./component/Body";
import "./style.css";

function App() {
  return (
    <div className="app-shell">
      <Header />
      <Body />
    </div>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);
