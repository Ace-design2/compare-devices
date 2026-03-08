import { useState } from "react";
import "./App.css";
import LandingPage from "./pages/LandingPage";
import ComparePage from "./pages/ComparePage";

export type PageState = "landing" | "compare";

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
        {currentPage === "landing" ? (
          <LandingPage onContinue={() => setCurrentPage("compare")} />
        ) : (
          <ComparePage />
        )}
      </main>
    </div>
  );
}

export default App;
