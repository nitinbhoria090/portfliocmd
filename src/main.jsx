import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";
// import './index.css'        // your original CSS (use your real file name)
import './animations.css'   // animations, after it
import './tilt3d.js'

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);