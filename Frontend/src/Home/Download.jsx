import React from "react";
import { useAuth } from "../context/AuthProvider";
import { useAuth1 } from "../context/AuthProvider1"; // Admin authentication
import toast from "react-hot-toast";
const Download = () => {
  const [authUser] = useAuth(); // User authentication
  const [authAdmin] = useAuth1(); // Admin authentication

  const handleDownload1 = () => {
    const fileId = "1Se926U28J5JSvJM--JHwy2j3TszIgWwK";
    const downloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;

    const link = document.createElement("a");
    link.href = downloadUrl;
    link.setAttribute("download", "PlanOfWork.pdf");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownload2 = () => {
    const fileId = "1knTXMtHIsJjeGXZSxMjCsK6r3nklJxpQ";
    const downloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;

    const link = document.createElement("a");
    link.href = downloadUrl;
    link.setAttribute("download", "Progress_Report.pdf"); // Change file name as needed
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // const handleDownload3 = ()=>{
  //   const fileId = "";
  //   const downloadUrl =``;

  //   const link = document.createElement("a");
  //   link.href = downloadUrl;
  //   link.setAttribute("download", "Final_Presentation.pdf"); // Change file name as needed
  //   document.body.appendChild(link);
  //   link.click();
  //   document.body.removeChild(link);
  // };



  const handleAction = (actionType) => {
    if (!authUser && !authAdmin) {
      // No user or admin logged in → Show alert
      toast.error("Please Login first");
      return;
    }

    // If logged in (either admin or user), perform the action
    if (actionType === "PlanOfWork") {
      handleDownload1();
    }
    else if (actionType === "ProgressReport") { 
      console.log("function to handle progress report downloading");
      handleDownload2();
    }
    else if (actionType === "FinalPresentation") { 
      console.log("function to handle final presentation downloading");
      // handleDownload3();
      document.getElementById("my_modal_4").showModal();
    }
    else {
      document.getElementById("my_modal_4").showModal();
    }
  };

  return (
    <>
      <hr className="my-20" />
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 p-5">
        <h1 className="mb-20 text-4xl font-bold text-center">Legal AI - Project Docs</h1>
        <div className="flex flex-wrap justify-center gap-4 text-center text-white">
          <div
            className="cursor-pointer w-full sm:w-1/3 md:w-1/4 bg-black p-10 rounded-xl opacity-90 hover:opacity-100 hover:shadow-xl hover:shadow-slate-600 dark:bg-base-100 dark:text-black"
            onClick={() => handleAction("PlanOfWork")}
          >
            Plan of Work
          </div>
          <div
            className="cursor-pointer w-full sm:w-1/3 md:w-1/4 bg-black p-10 rounded-xl opacity-90 hover:opacity-100 hover:shadow-xl hover:shadow-slate-600 dark:bg-base-100 dark:text-black"
            onClick={() => handleAction("ProgressReport")}
          >
            Progress Report
          </div>
          <div
            className="cursor-pointer w-full sm:w-1/3 md:w-1/4 bg-black p-10 rounded-xl opacity-90 hover:opacity-100 hover:shadow-xl hover:shadow-slate-600 dark:bg-base-100 dark:text-black"
            onClick={() => handleAction("FinalPresentation")}
          >
            Final Presentation
          </div>
        </div>

        {/* Modal for "Not Yet Uploaded" message */}
        <dialog id="my_modal_4" className="modal">
          <div className="modal-box">
            <form method="dialog">
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 text-black">
                ✕
              </button>
            </form>
            <h3 className="font-bold text-lg text-red-600">Not Yet Uploaded...</h3>
          </div>
        </dialog>
      </div>
    </>
  );
};

export default Download;