import React from "react";
import Navbar1 from "../components/Navbar1";
import UserDashboard1 from "./UserDashboard1";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();
  return (
    <>
      <Navbar1/>
      <UserDashboard1/>
      <button
        className="fixed bottom-5 right-5 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 ease-in-out transform hover:scale-110 animate-bounce flex items-center justify-center w-16 h-16"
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
    </>
  );
}

export default UserDashboard;
