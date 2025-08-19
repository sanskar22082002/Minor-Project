// import React from "react";
import Home from "./Home/Home";
// import { Route, Routes } from "react-router-dom";
import React, { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

// import Courses from "./Courses/Courses";
// import Chatpage from "./ChatPage/ChatPage";
import DocumentSummarization from "./ChatPage/DocumentSummarization";
import DocumentClassification from "./ChatPage/DocumentClassification";
import Signup from "./components/Signup";

import { Toaster } from "react-hot-toast";
import AdminHome from "./Admin/AdminHome";
import { useAuth1 } from "./context/AuthProvider1";
import { useAuth } from "./context/AuthProvider";
import AdminLogin from "./components/AdminLogin";
import AdminHome1 from "./Admin/AdminHome1";
import Navbar1 from "./components/Navbar1";
import AdminSignup from "./components/AdminSignup";
import ExplorePage from "./User/ExplorePage";
import UserHome from "./User/UserHome";
import UserDashboard from "./User/UserDashboard";
import DocumentDetails from "./User/DocumentDetails";
import DocumentDetails2 from "./Admin/DocumentDetails2";


// Function to update tab title dynamically
const TitleUpdater = () => {
  const location = useLocation();

  useEffect(() => {
    let title = "Legal AI"; // Default title

    // Define exact page titles
    const titles = {
      "/": "Legal AI",
      "/Signup": "User Signup",
      "/AdminSignup": "Admin Signup",
      "/adminHome": "Admin Panel",
      "/ExplorePage": "User Search",
      "/UserHome": "User Search",
      "/userdashboard": "User Dashboard",
    };

    // Check if the current path has an exact title mapping
    if (titles[location.pathname]) {
      title = titles[location.pathname];
    } 
    // Handle dynamic document details pages
    else if (location.pathname.startsWith("/document-details/")) {
      title = "Document Details";
    } 

    else if (location.pathname.startsWith("/document-details2/")) {
      title = "Document Details";
    } 
    

    document.title = title;
  }, [location]);

  return null;
};

const App = () => {
  const [authAdmin, setAuthAdmin] = useAuth1();
  const [authUser, setAuthUser] = useAuth();
  const user = JSON.parse(localStorage.getItem("Users"));
  return (
    <>
    <TitleUpdater />
      <div className="">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/ChatPage/DocumentSummarization"
            element={<DocumentSummarization />}
          />
          <Route
            path="/ChatPage/DocumentClassification"
            element={<DocumentClassification />}
          />
          <Route path="/:section" element={<Home />} />
          <Route path="/Signup" element={<Signup />} />

          <Route path="/AdminSignup" element={<AdminSignup />} />
          <Route
            path="/adminHome"
            element={authAdmin ? <AdminHome /> : <AdminLogin />}
          />

          <Route path="/ExplorePage" element={<ExplorePage />} />
          <Route path="/UserHome" element={ authUser? <UserHome/> : <Home/> } />
          <Route path="/userdashboard" element={<UserDashboard/>} />
          <Route path="/document-details/:id" element={<DocumentDetails />} />
          <Route path="/document-details2/:id" element={<DocumentDetails2 />} />
          
        </Routes>
        <Toaster />
      </div>
    </>
  );
};
export default App;