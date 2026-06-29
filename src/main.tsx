import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./i18n";
import { migrateLegacyBranding } from "@/config/branding";

migrateLegacyBranding();

createRoot(document.getElementById("root")!).render(<App />);
