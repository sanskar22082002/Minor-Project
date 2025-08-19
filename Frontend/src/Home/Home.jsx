import React, { useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar1 from "../components/Navbar1";
import Banner from "../components/Banner";
import Freebook from "../components/Freebook";
import Footer from "../components/Footer";
import Content1 from "./Content1";
import Hero from "./Hero";
import About from "./About";
import Download from "./Download";
import Service from "./Service";
import Login from "../components/Login";
import AdminLogin from "../components/AdminLogin";
import { useAuth } from "../context/AuthProvider";

function Home() {
  const { section } = useParams();
  const navigate = useNavigate();
  const [authUser, setAuthUser] = useAuth();

  useEffect(() => {
    if (section) {
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [section]);

  // Prevent Back Button Navigation
  useEffect(() => {
    const handleBackButton = (event) => {
      event.preventDefault();
      navigate(1); // Prevent going back
    };

    window.history.pushState(null, "", window.location.href);
    window.addEventListener("popstate", handleBackButton);

    return () => {
      window.removeEventListener("popstate", handleBackButton);
    };
  }, [navigate]);

  return (
    <div className="w-full overflow-x-hidden  ">
      <Navbar1 />
      <Hero />
      <section id="about" className="w-full"></section>
      <Banner />
      <section id="services" className="w-full"></section>
      <Service />
      <section id="team" className="w-full">
        <Freebook />
      </section>
      <section id="About" className="w-full"></section>
      <About />
      <Download />
      <Footer />
      <Login />
      <AdminLogin />
      {/* Floating Button - Only Visible if authUser Exists */}
      {authUser && (
        <button
        className="fixed bottom-5 right-5 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 ease-in-out transform hover:scale-110 animate-bounce flex items-center justify-center w-16 h-16 z-50"
        onClick={() => navigate("/UserHome")}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
          className="w-8 h-8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35m0 0a7 7 0 1 0-9.9 0 7 7 0 0 0 9.9 0z"
          />
        </svg>
      </button>
      )}
    </div>
  );
}

export default Home;
