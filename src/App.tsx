import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ContractList from "./pages/ContractList";
import { ToastProvider } from "./contexts/ToastContext";
import { ToastContainer } from "./components/Toast/ToastContainer";

function App() {
  return (
        <ToastProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/contracts" element={<ContractList />} />
            </Routes>
          </Router>
          <ToastContainer /> 
      </ToastProvider>
  );
}

export default App;
