import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { SignalsProvider } from "./hooks/use-signals.tsx";

// Inject Poppins font
const link = document.createElement('link');
link.rel = 'stylesheet';
link.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap';
document.head.appendChild(link);

// Inject global style to override font-sans
const style = document.createElement('style');
style.textContent = `
  :root {
    --font-sans: "Poppins", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif !important;
  }
  body {
    font-family: var(--font-sans) !important;
  }
`;
document.head.appendChild(style);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SignalsProvider>
      <App />
    </SignalsProvider>
  </StrictMode>,
);