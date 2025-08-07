import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/footer/Footer";
import ScrollPage from "../../ScrollPage";

const RoutLayout = () => {
  useEffect(() => {
    document.title = "HomePage Zando ";
  }, []);

  return (
    <div>
      <ScrollPage />
      <Navbar />

      <Outlet />

      <Footer />

      {/* Render the LoginModal here */}
    </div>
  );
};

export default RoutLayout;
