import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { CallProvider } from "./context/CallContext";
import { BydropDialogHost } from "./components/common/BydropDialog";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <CallProvider>
          <App />
          <BydropDialogHost />
        </CallProvider>
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>
);
