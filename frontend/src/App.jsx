import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import FraudPage from "./pages/FraudPage";
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fraud" element={<FraudPage />} />
      </Routes>
    </Router>
  );
}

export default App;
