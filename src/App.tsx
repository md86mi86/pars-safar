import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./AppRoutes";
import Header from "./Components/Header";
import Footer from "./Components/Footer";

const App:React.FC = () => {
  return (
    <>
      <div className="overflow-hidden w-full min-h-screen flex justify-center items-center flex-col bg-[#101010] text-white select-none">
        <BrowserRouter>
          <Header />
          <AppRoutes />
          <Footer />
        </BrowserRouter>
      </div>
    </>
  );
};

export default App;
