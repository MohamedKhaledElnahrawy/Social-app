import React from "react";
import Navbar from "./../components/navbar/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../components/footer/Footer";

export default function MainLayout() {
  return (
    <div className="bg-blue-200">
      <Navbar />
      <div className="   min-h-screen pb-10">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
