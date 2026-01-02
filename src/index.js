import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import HRProvider from "./context/HRContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <HRProvider>
    <App />
  </HRProvider>
);
