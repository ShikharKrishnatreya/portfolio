import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { useGSAP } from "@gsap/react";
import "@fontsource-variable/inter";
import "./index.css";
import App from "./App.jsx";

gsap.registerPlugin(Draggable, useGSAP);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
