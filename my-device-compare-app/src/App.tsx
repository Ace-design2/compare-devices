import { useState } from "react";
import "./App.css";
import LandingPage from "./pages/LandingPage";
import ComparePage from "./pages/ComparePage";
import RecommendPage from "./pages/RecommendPage";

export type PageState = "landing" | "compare" | "recommend";

function App() {
  const [currentPage, setCurrentPage] = useState<PageState>("landing");

  return (
    <div className="app-container">
      <header>
        <div
          className="logo"
          onClick={() => setCurrentPage("landing")}
          style={{ cursor: "pointer" }}
        >
          DeviceTech
        </div>
      </header>

      <main>
        {currentPage === "landing" && (
          <LandingPage onContinue={(type) => setCurrentPage(type || "compare")} />
        )}
        {currentPage === "compare" && <ComparePage />}
        {currentPage === "recommend" && <RecommendPage />}
      </main>
    </div>
  );
}

export default App;
