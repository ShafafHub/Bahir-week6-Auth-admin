import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { AuthProvider } from "./context/AuthContext"; // LOGIN SYSTEM IMPORT

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      {" "}
      {/* PORJECT PROVIDE HERE */}
      <App />
    </AuthProvider>
  </React.StrictMode>,
);
