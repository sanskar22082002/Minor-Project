import React from "react";
import { useAuth } from "../context/AuthProvider"; // User authentication
import { useAuth1 } from "../context/AuthProvider1"; // Admin authentication
import { ArrowLongRightIcon, DocumentMagnifyingGlassIcon } from "@heroicons/react/20/solid";
import toast from "react-hot-toast";

const Banner = () => {
  const [authUser] = useAuth(); // Get user authentication state
  const [authAdmin] = useAuth1(); // Get admin authentication state

  const handleSearchClick = () => {
    if (authAdmin) {
      // Prevent admin from accessing user-only pages
      toast.error("Login as User!");
    } else if (authUser) {
      // If user is logged in, navigate to /UserHome
      window.location.href = "/UserHome";
    } else {
      // If no one is logged in, show the login modal
      document.getElementById("Login1").showModal();
    }
  };

  return (
    <>
      <hr className="my-20" />
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col-reverse md:flex-row gap-x-5 md:gap-x-20">
        <div className="w-full md:w-1/2">
          <div className="space-y-12">
            <h1 className="text-4xl font-bold">
              Hello, welcome here to learn something{" "}
              <span className="text-pink-500">new everyday!!!</span>
            </h1>
            <p className="text-xl">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ad
              obcaecati earum quisquam commodi cupiditate, reprehenderit rerum
              reiciendis, esse distinctio officia laborum. Non fuga mollitia
              rerum harum possimus odit beatae laborum.
            </p>
            <button
              className="btn btn-neutral w-1/2 btn-xs sm:btn-sm md:btn-md flex items-center justify-center gap-2 transition-all duration-500 transform hover:scale-110 hover:bg-gray-800 shadow-lg hover:shadow-2xl animate-pulse bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-3 px-6 rounded-full relative overflow-hidden group"
              onClick={handleSearchClick}
            >
              <span className="absolute inset-0 bg-white opacity-10 group-hover:opacity-20 transition duration-500"></span>
              
              {/* Hide icon on mobile, show on md (>=768px) */}
              <DocumentMagnifyingGlassIcon className="h-6 w-6 ml-2 animate-spin-slow group-hover:animate-none hidden md:inline" />
              
              <span className="flex items-center justify-center h-full leading-none">
                Search Documents
              </span>
              </button>

          </div>
        </div>
        <div className="w-full md:w-1/2 ">
          <img
            src="https://res.cloudinary.com/dqsd7cbfg/image/upload/v1741434177/Search_ljwya9.jpg"
            className="w-full aspect-[16/9] rounded-xl object-cover"
            alt="Business Analysis"
          />
        </div>
      </div>
    </>
  );
};

export default Banner;