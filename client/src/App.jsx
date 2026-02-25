import { Routes, Route } from "react-router-dom";
import DocumentationLayout from "./components/layout/DocumentationLayout";
import Home from "./pages/Home";
import Javascript from "./pages/Javascript";
import Typescript from "./pages/Typescript";
import DSA from "./pages/DSA";
import SystemDesign from "./pages/SystemDesign";

const App = () => {
  return (
    <div className="min-h-screen bg-white text-black selection:bg-black selection:text-white font-sans">
      <Routes>
        <Route element={<DocumentationLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/javascript" element={<Javascript />} />
          <Route path="/typescript" element={<Typescript />} />
          <Route path="/dsa" element={<DSA />} />
          <Route path="/system-design" element={<SystemDesign />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
