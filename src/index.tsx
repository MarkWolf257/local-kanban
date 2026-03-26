/* @refresh reload */
import { render } from "solid-js/web";
import "./index.css";
import App from "./App.tsx";
import { AppProvider } from "@/context/AppProvider.tsx";

const root = document.getElementById("root");

render(
  () => (
    <AppProvider>
      <App />
    </AppProvider>
  ),
  root!,
);
