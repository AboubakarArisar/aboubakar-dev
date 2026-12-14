import { lazy, Suspense, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import AppRouter from "./AppRouter.tsx";

const After = lazy(() => import("./After"))
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {location.pathname.replace(/\/$/, "") === "/after-hours" ? <Suspense fallback={<p>Entering After Hours…</p>}><After /></Suspense> : <AppRouter />}
  </StrictMode>
);
