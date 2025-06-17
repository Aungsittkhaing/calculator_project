import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ThemeContextProvider from "./context/ThemeContext.jsx";

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <App />
//   </StrictMode>
// );
const rootEl = document.querySelector("#root");
const root = createRoot(rootEl);
root.render(
  <ThemeContextProvider.Provider value="hello">
    <App />
  </ThemeContextProvider.Provider>
);
