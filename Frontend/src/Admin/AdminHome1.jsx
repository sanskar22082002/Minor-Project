import React, { useState, useEffect } from "react";
import AdminUploadnewdoc from "./AdminUploadnewdoc";
import DocumentsUploaded from "./DocumentsUploaded";
import DocumentQA from "./DocumentQA";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";

// import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
// GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js`;
GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.js",
  import.meta.url
).toString();

const AdminHome1 = () => {
  const [file, setFile] = useState(null);
  const [file1, setFile1] = useState(null);
  const [summary, setSummary] = useState("");
  const [classification, setClassification] = useState("");
  const [classificationReason, setClassificationReason] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [activeSection, setActiveSection] = useState("MyProfile");
  const [profileData, setProfileData] = useState({});
  const [showFileUpload, setShowFileUpload] = useState(false);
  const [showFileUpload1, setShowFileUpload1] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // Hamburger menu state
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [showEditDetailsModal, setShowEditDetailsModal] = useState(false);
  const [previousSection, setPreviousSection] = useState("");

  useEffect(() => {
    // console.log(localStorage.getItem("IngestDocIndex"));
    //     localStorage.removeItem("IngestDocIndex");

    const end = async () => {
      if (
        activeSection !== "DocumentQA" &&
        localStorage.getItem("IngestDocIndex")
      ) {
        console.log("End Querry Called");
        const jsonData = {
          index_name: localStorage.getItem("IngestDocIndex"),
        };

        console.log(jsonData, "abhi");
        console.log(jsonData.index_name);

        try {
          const response = await axios.post(
            "http://52.66.174.249:9000/delete",
            jsonData
          );
          console.log("Delete Response:", response.data);
          if (response.data.deleted) {
            localStorage.removeItem("IngestDocIndex");
          }
        } catch (error) {
          console.error("Error deleting index:", error);
        }
      }
    };

    end();
  }, [localStorage.getItem("IngestDocIndex")]);

  useEffect(() => {
    const hash = location.hash;
    if (hash === "#summarization") {
      setActiveSection("DocumentSummarization");
    } else if (hash === "#classification") {
      setActiveSection("DocumentClass");
    } else if (hash === "#qa") {
      setActiveSection("DocumentQA");
    }
  }, [location]);

  const handleSendMessage = () => {
    if (input.trim()) {
      setMessages((prev) => [...prev, { type: "text", content: input }]);
      setInput("");
    }
    if (file) {
      setMessages((prev) => [...prev, { type: "file", content: file.name }]);
      setFile(null);
    }
    setDragActive(false);
  };

  const handleSendMessage1 = () => {
    if (input.trim()) {
      setMessages((prev) => [...prev, { type: "text", content: input }]);
      setInput("");
    }
    if (file1) {
      setMessages((prev) => [...prev, { type: "file", content: file1.name }]);
      setFile1(null);
    }
    setDragActive(false);
  };

  const handleFileUpload = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      setFile(uploadedFile);
    }
  };
  const handleFileUpload1 = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      setFile1(uploadedFile);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
    }
    setDragActive(false);
  };

  const handleDrop1 = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile1(droppedFile);
    }
    setDragActive(false);
  };

  const handleMenuOptionClick = (section) => {
    setActiveSection(section);
    setIsMobileMenuOpen(false); // Close menu on option click
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  //   const handleShowResult = () => {
  //     if (file) {
  //       // Simulate processing logic
  //       setTimeout(() => {
  //         const mockSummary =
  //           "This is the automatically generated summary for your uploaded document.";
  //         setSummary(mockSummary);
  //       }, 1000); // Simulated delay
  //     }
  //   };

  // Handle drag & drop functionality

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // function for converting markdown to text format
  function markdownToPlainText(markdown) {
    return (
      markdown
        // Convert headings (remove # but keep spacing)
        .replace(/^#{1,6}\s*/gm, "")
        // Convert bold and italic text
        .replace(/\*\*\*(.*?)\*\*\*/g, "$1") // bold + italic (***text***)
        .replace(/\*\*(.*?)\*\*/g, "$1") // bold (**text**)
        .replace(/\*(.*?)\*/g, "$1") // italic (*text*)
        .replace(/__(.*?)__/g, "$1") // bold (__text__)
        .replace(/_(.*?)_/g, "$1") // italic (_text_)
        // Convert inline code and code blocks
        .replace(/`([^`]+)`/g, "$1") // inline code (`text`)
        .replace(/```[\s\S]*?```/g, "") // remove fenced code blocks
        // Convert lists (keep list items but remove bullets)
        .replace(/^\s*[-*+]\s+/gm, "- ") // unordered lists
        .replace(/^\s*\d+\.\s+/gm, "") // ordered lists
        // Convert blockquotes (remove > but keep indentation)
        .replace(/^\s*>+\s?/gm, "")
        // Convert links (keep text, remove URL)
        .replace(/\[([^\]]+)\]\([^\)]+\)/g, "$1")
        // Remove images ![alt](url)
        .replace(/!\[.*?\]\(.*?\)/g, "")
        // Remove extra spaces and new lines
        .trim()
    );
  }

  // function to clean string used in the handle summary if(file){} condition statement
  function cleanString(inputString) {
    return inputString.replace(/\s+/g, " ").trim();
  }
  const [loading, setLoading] = useState(false); // Add loading state
  const [loading1, setLoading1] = useState(false); // Add loading state
  const [summarizationError, setSummarizationError] = useState(null);
  const [classificationError, setClassificationError] = useState(null);
  // Simulate summarization process
  const handleSummarize = async () => {
    console.log("Quick summarize");
    setLoading(true);
    setSummarizationError(null); // Reset error state before starting
    setSummary(""); // Clear previous summary

    let pages = [];
    if (!file) {
      setSummarizationError("No file selected.");
      setLoading(false);
      document.getElementById("fileUpload1").value = "";
      return;
    }

    const reader = new FileReader();
    reader.readAsArrayBuffer(file);

    reader.onload = async function () {
      try {
        const pdfData = new Uint8Array(reader.result);
        const pdf = await getDocument({
          data: pdfData,
          standardFontDataUrl: "node_modules/pdfjs-dist/standard_fonts/",
        }).promise;

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const text = textContent.items.map((item) => item.str).join(" ");

          pages.push({
            page_number: i,
            page_char_count: text.length,
            page_token_count: text.length / 4,
            page_word_count: text.split(" ").length,
            page_sentence_count_raw: text.split(".").length,
            text: cleanString(text),
          });
        }

        const jsonData = {
          doc_id: 12345,
          doc_name: file.name,
          metadata: {},
          pages: pages,
        };

        await axios
          .post("http://52.66.174.249:7000/summarize", jsonData)

          .then((res) => {
            console.log(JSON.stringify(res.data));
            setSummary(markdownToPlainText(res.data.summarization));
          })
          .catch((err) => {
            console.error(err);
            setSummarizationError("Failed to fetch summary."); // Show error message in UI
          })
          .finally(() => {
            setLoading(false); // Stop loading after request completes
          });
      } catch (error) {
        console.error("Error processing file:", error);
        setSummarizationError(
          "An error occurred while processing the document."
        );
        setLoading(false);
      }
    };

    reader.onerror = () => {
      console.error("Error reading the file.");
      setSummarizationError("Failed to read the file.");
      setLoading(false);
    };
  };

  // Handle summary download
  const handleDownloadSummary = () => {
    const element = document.createElement("a");
    const fileBlob = new Blob([summary], { type: "text/plain" });
    element.href = URL.createObjectURL(fileBlob);
    element.download = "summary.txt";
    document.body.appendChild(element);
    element.click();
  };

  // Stimulate classification process
  const handleClassify = async () => {
    console.log("Quick Classify");
    setLoading1(true);
    setClassification(null);
    setClassificationReason(null);
    setClassificationError(null);

    let pages = [];

    if (!file1) {
      setClassificationError("Please upload a file before classification.");
      setLoading1(false);

      // Reset file input (use a reference to reset it manually)
      document.getElementById("fileUpload").value = "";
      return;
    }

    const reader = new FileReader();
    reader.readAsArrayBuffer(file1);

    reader.onload = async function () {
      const pdfData = new Uint8Array(reader.result);

      try {
        const pdf = await getDocument({
          data: pdfData,
          standardFontDataUrl: "node_modules/pdfjs-dist/standard_fonts/",
        }).promise;

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const text = textContent.items.map((item) => item.str).join(" ");

          pages.push({
            page_number: i,
            page_char_count: text.length,
            page_token_count: text.length / 4,
            page_word_count: text.split(" ").length,
            page_sentence_count_raw: text.split(".").length,
            text: cleanString(text),
          });
        }

        const jsonData1 = {
          doc_id: 12345,
          doc_name: file1.name,
          metadata: {},
          pages: pages,
        };

        // console.log(jsonData1);

        // Send data to classification API
        const response = await axios.post(
          "http://52.66.174.249:8000/classify",
          jsonData1
        );

        setClassification(
          "• " + response.data.classification.category.join("\n• ")
        );
        setClassificationReason(
          markdownToPlainText(
            JSON.stringify(response.data.classification.reason)
          )
        );
      } catch (err) {
        console.error("Error during classification:", err);
        setClassificationError("Failed to fetch classification");
      } finally {
        setLoading1(false);
      }
    };

    reader.onerror = () => {
      console.error("Error reading the file.");
      setClassificationError("Failed to read the file.");
      setLoading1(false);
    };
  };

  // Handle classification download
  const handleDownloadClassify = () => {
    const element = document.createElement("a");
    const fileBlob = new Blob(
      [
        "Classified Type:" +
          "\n" +
          "\n" +
          classification +
          "\n" +
          "\n" +
          "Reason:" +
          "\n" +
          "\n" +
          classificationReason,
      ],
      { type: "text/plain" }
    );

    element.href = URL.createObjectURL(fileBlob);
    element.download = "classification.txt";
    document.body.appendChild(element);
    element.click();
  };

  const storedObjectString = localStorage.getItem("Admin");
  const myObject = JSON.parse(storedObjectString);
  // Fetch profile data from database (simulated here)
  useEffect(() => {
    const fetchDocuments = async () => {
      const adminInfo = {
        adminid: myObject.id,
      };

      await axios
        .post("http://localhost:4001/admin/adminDocumentsUploaded", adminInfo)
        .then((res) => {
          if (res.data) {
            console.log(res.data.docs.length);
            setProfileData({
              name: myObject.name,
              email: myObject.email,
              phone: myObject.phone,
              dob: myObject.dob,
              gender: myObject.gender,
              aadhaar: myObject.aadhaar,
              profession: myObject.profession,
              organisation: myObject.organisation,
              // docUploaded: myObject.docUploaded,
              docUploaded: res.data.docs.length,
              registeredDate: myObject.registeredDate,
            });
          }
        })
        .catch((err) => {
          if (err.response) {
            console.error(err);
          }
        });
    };

    fetchDocuments();
  }, []);

  // Handle file upload

  const renderChangePasswordModal = () => {
    const [day, month, year] = profileData.dob.split("/").map(Number);
    const originalDate = new Date(year, month - 1, day);

    const savePassword = async (data) => {
      // Save password in database (simulated here)
      const admindetails = {
        name: profileData.name,
        email: profileData.email,
        phone: profileData.phone,
        dob: originalDate,
        gender: profileData.gender,
        aadhaar: profileData.aadhaar,
        profession: profileData.profession,
        organisation: profileData.organisation,
        currentpass: data.currentpass,
        newpassword: data.newpassword,
        confirmPassword: data.confirmpassword,
      };

      await axios
        .post("http://localhost:4001/admin//adminChangePassword", admindetails)
        .then((res) => {
          console.log(res.data);
          if (res.data) {
            setShowChangePasswordModal(false);
            window.location.reload();
            toast.success(res.data.message);
          }
        })
        .catch((err) => {
          if (err.response) {
            console.log(err);
            toast.error("Error: " + err.response.data.message);
          }
        });
    };
    return (
      <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center">
        <div className="bg-white rounded-lg p-6 w-96 shadow-lg">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Change Password
          </h2>
          <form
            onSubmit={handleSubmit(savePassword)}
            method="dialog"
            className="space-y-4 text-black"
          >
            <div className="mb-4">
              <label className="block text-gray-600 font-medium mb-1">
                Current Password
                <input
                  type="password"
                  className="w-full p-2 border rounded-md"
                  placeholder="Enter current password"
                  {...register("currentpass", { required: true })}
                />
              </label>
              {errors.currentpass && (
                <span className="p-2 text-sm text-red-500">
                  This field is required
                </span>
              )}
            </div>
            <div className="mb-4">
              <label className="block text-gray-600 font-medium mb-1">
                New Password
                <input
                  type="password"
                  className="w-full p-2 border rounded-md"
                  placeholder="Enter new password"
                  {...register("newpassword", { required: true })}
                />
              </label>
              {errors.newpassword && (
                <span className="p-2 text-sm text-red-500">
                  This field is required
                </span>
              )}
            </div>
            <div className="mb-4">
              <label className="block text-gray-600 font-medium mb-1">
                Confirm Password
                <input
                  type="password"
                  className="w-full p-2 border rounded-md"
                  placeholder="Confirm new password"
                  {...register("confirmpassword", { required: true })}
                />
              </label>
              {errors.confirmpassword && (
                <span className="p-2 text-sm text-red-500">
                  This field is required
                </span>
              )}
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                className="bg-red-500 text-white px-4 py-2 rounded-md"
                onClick={() => setShowChangePasswordModal(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded-md"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const renderEditDetailsModal = () => {
    const editDetails = async (data) => {
      // Edit details in database (simulated here)
      const admindetails = {
        name: data.name,
        newemail: data.email,
        email: profileData.email,
        phone: data.phone,
        dob: data.dob,
        gender: data.gender,
        aadhaar: data.aadhaar,
        profession: data.profession,
        organisation: data.organisation,
        password: data.password,
      };

      await axios
        .post("http://localhost:4001/admin/adminEditDetails", admindetails)
        .then((res) => {
          if (res.data) {
            setShowEditDetailsModal(false);
            // let storedUser = localStorage.getItem("Admin");
            // storedUser = JSON.parse(storedUser);

            // Modify the object
            // storedUser.age = 31; // Update age
            // storedUser.name = "Jane Doe"; // Update name

            // Save the updated object back to localStorage
            // localStorage.setItem("Admin", JSON.stringify(storedUser));
            localStorage.setItem("Admin", JSON.stringify(res.data.admin));
            window.location.reload();
            toast.success(res.data.message);
          }
        })
        .catch((err) => {
          if (err.response) {
            console.log(err);
            toast.error("Error: " + err.response.data.message);
          }
        });
    };

    return (
      <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center">
        <div
          className="bg-white rounded-lg p-8 w-full max-w-4xl shadow-lg overflow-y-auto"
          style={{
            marginTop: "5rem",
            maxHeight: "calc(100vh - 10rem)", // Limit modal height
          }}
        >
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Edit Details
          </h2>
          <form
            onSubmit={handleSubmit(editDetails)}
            method="dialog"
            className="space-y-4 text-black"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="mb-4">
                <label className="block text-gray-600 font-medium mb-1">
                  Name:
                  <input
                    type="text"
                    className="w-full p-3 border rounded-md"
                    placeholder="Enter your name"
                    {...register("name", { required: true })}
                  />
                </label>
                {errors.name && (
                  <span className="p-2 text-sm text-red-500">
                    This field is required
                  </span>
                )}
              </div>
              <div className="mb-4">
                <label className="block text-gray-600 font-medium mb-1">
                  Email:
                  <input
                    type="email"
                    className="w-full p-3 border rounded-md"
                    placeholder="Enter your email"
                    {...register("email", { required: true })}
                  />
                </label>
                {errors.email && (
                  <span className="p-2 text-sm text-red-500">
                    This field is required
                  </span>
                )}
              </div>
              <div className="mb-4">
                <label className="block text-gray-600 font-medium mb-1">
                  Phone no:
                  <input
                    type="tel"
                    className="w-full p-3 border rounded-md"
                    placeholder="Enter your phone number"
                    {...register("phone", { required: true })}
                  />
                </label>
                {errors.phone && (
                  <span className="p-2 text-sm text-red-500">
                    This field is required
                  </span>
                )}
              </div>
              <div className="mb-4">
                <label className="block text-gray-600 font-medium mb-1">
                  Date of Birth:
                  <input
                    type="date"
                    className="w-full p-3 border rounded-md"
                    placeholder="Enter DOB"
                    {...register("dob", { required: true })}
                  />
                </label>
                {errors.dob && (
                  <span className="p-2 text-sm text-red-500">
                    This field is required
                  </span>
                )}
              </div>

              <div className="mb-4">
                <label className="block text-gray-600 font-medium mb-1">
                  Gender:
                </label>
                <select
                  className="w-full p-3 border rounded-md"
                  {...register("gender", { required: true })}
                >
                  <option disabled selected>
                    Select Gender
                  </option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                {errors.gender && (
                  <span className="p-2 text-sm text-red-500">
                    This field is required
                  </span>
                )}
              </div>

              <div className="mb-4">
                <label className="block text-gray-600 font-medium mb-1">
                  Organization:
                  <input
                    type="text"
                    className="w-full p-3 border rounded-md"
                    placeholder="Enter organization"
                    {...register("organisation", { required: true })}
                  />
                </label>
                {errors.organisation && (
                  <span className="p-2 text-sm text-red-500">
                    This field is required
                  </span>
                )}
              </div>
              <div className="mb-4">
                <label className="block text-gray-600 font-medium mb-1">
                  Aadhaar Id:
                  <input
                    type="text"
                    className="w-full p-3 border rounded-md"
                    placeholder="Enter your Aadhaar ID"
                    {...register("aadhaar", {
                      required: true,
                      pattern: /^[0-9]{12}$/, // Validates exactly 12 digits
                    })}
                  />
                </label>
                {errors.aadhaar && (
                  <span className="p-2 text-sm text-red-500">
                    This field is required
                  </span>
                )}
              </div>
              <div className="mb-4">
                <label className="block text-gray-600 font-medium mb-1">
                  Profession:
                </label>
                <select
                  className="w-full p-3 border rounded-md"
                  {...register("profession", { required: true })}
                >
                  <option disabled selected>
                    Select Profession
                  </option>
                  <option value="Lawyer">Lawyer</option>
                  <option value="Judge">Judge</option>
                  <option value="Student">Student</option>
                  <option value="Legal Researcher">Legal Researcher</option>
                </select>
                {errors.profession && (
                  <span className="p-2 text-sm text-red-500">
                    This field is required
                  </span>
                )}
              </div>
              <div className="mb-4">
                <label className="block text-gray-600 font-medium mb-1">
                  Password:
                  <input
                    type="password"
                    className="w-full p-3 border rounded-md"
                    placeholder="Enter your name"
                    {...register("password", { required: true })}
                  />
                </label>
                {errors.password && (
                  <span className="p-2 text-sm text-red-500">
                    This field is required
                  </span>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-4 mt-6">
              <button
                type="button"
                className="bg-red-500 text-white px-6 py-3 rounded-md"
                onClick={() => setShowEditDetailsModal(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-3 rounded-md"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    if (activeSection === "MyProfile") {
      return (
        <div className="flex min-h-screen max-h-max bg-gray-100 dark:bg-[#222] overflow-hidden">
          <div className="flex-1 p-6 py-4">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4 dark:text-white">
              My Profile
            </h2>
            <div className="flex direction-row items-center gap-2 mb-4">
              <div className="px-4 py-5 bg-green-500 rounded-lg">
                <h1 className="text-lg font-medium">
                  No. of Document Uploaded :
                </h1>
                <span className="text-4xl font-medium">
                  {profileData.docUploaded}
                </span>
              </div>
              <div className="px-4 py-5 bg-blue-500 rounded-lg">
                <h1 className="text-lg font-medium">Registration Date : </h1>
                <span className="text-4xl font-medium">
                  {profileData.registeredDate}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="font-semibold">Name:</span>
                <span>{profileData.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">Email:</span>
                <span>{profileData.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">Phone:</span>
                <span>{profileData.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">Date of Birth:</span>
                <span>{profileData.dob}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">Gender:</span>
                <span>{profileData.gender}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">Aadhaar ID:</span>
                <span>{profileData.aadhaar}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">Profession:</span>
                <span>{profileData.profession}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">Organization:</span>
                <span>{profileData.organisation}</span>
              </div>
              <button
                className="bg-blue-600 text-white font-medium px-5 py-2 rounded-md mr-4"
                onClick={() => setShowChangePasswordModal(true)}
              >
                Change Password
              </button>
              <button
                className="bg-green-600 text-white font-medium px-5 py-2 rounded-md"
                onClick={() => setShowEditDetailsModal(true)}
              >
                Edit Details
              </button>
            </div>
          </div>
        </div>
      );
    } else if (activeSection === "DocUploaded") {
      return <DocumentsUploaded />;
    } else if (activeSection === "Uploadnew") {
      return <AdminUploadnewdoc />;
    } else if (activeSection === "DocumentClass") {
      return (
        <div className="flex min-h-screen max-h-max bg-gray-100 dark:bg-[#222] overflow-hidden">
          {/* Left Side Navigation Menu */}

          {/* Main Content Area */}
          <div className="flex-1 p-6 py-4">
            <h1 className="text-3xl font-semibold text-gray-800 mb-4 dark:text-white">
              Document Classification
            </h1>

            {/* Enhanced File Upload Section with Drag & Drop */}
            <div
              className={`mb-4 border-4 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                dragActive ? "border-blue-600 bg-blue-50" : "border-gray-300"
              }`}
              style={{ width: "100%", height: "300px" }}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop1}
            >
              <input
                id="fileUpload"
                type="file"
                className="hidden dark:text-white"
                onChange={loading1 ? null : handleFileUpload1}
                disabled={loading1}
              />

              <label htmlFor="fileUpload" className="block h-full">
                <p className="text-lg text-gray-700 font-medium mb-12 dark:text-white">
                  {loading1
                    ? "Processing..."
                    : "Drag & drop a document (pdf format) here, or "}
                  {!loading1 && (
                    <span className="text-blue-600 underline">browse</span>
                  )}
                </p>
                {/* <FontAwesomeIcon icon={faArrowUpFromBracket} /> */}
                <i className="fa-solid fa-file fa-7x"></i>

                {file1 && !loading1 && (
                  <p className="mt-3 text-gray-600 text-sm sm:text-base max-w-xs sm:max-w-sm mx-auto overflow-hidden text-ellipsis whitespace-nowrap border border-gray-100 p-2 rounded-md dark:text-white">
                    Uploaded: <strong>{file1.name}</strong> (
                    {(file1.size / 1024).toFixed(2)} KB)
                  </p>
                )}
              </label>
            </div>
            {/* Classify Button */}
            <button
              className={`bg-blue-600 text-white font-medium px-5 py-3 rounded-md hover:bg-blue-700 transition duration-300 ${
                loading1 ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-700"
              }`}
              onClick={handleClassify}
              disabled={loading1} // Disable button when loading
            >
              {loading1 ? "Classifying..." : "Classify Document"}
            </button>
            {/* Error Display */}
            {!loading1 && classificationError && (
              <div className="mt-8 p-6 bg-red-100 shadow-lg rounded-lg text-center border border-red-500">
                <h2 className="text-2xl font-semibold text-red-700 mb-4">
                  Error
                </h2>
                <p className="text-red-600">{classificationError}</p>
              </div>
            )}

            {/* Display Classify or Loading Indicator */}
            {loading1 && (
              <div className="mt-8 p-6 bg-white shadow-lg rounded-lg text-center dark:bg-black">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4 dark:text-white">
                  Processing...
                </h2>
                <p className="text-gray-600 dark:text-white">
                  Please wait while the document is being Classified.
                </p>
              </div>
            )}

            {/* Display Class in Textarea */}
            {!loading1 && classification && (
              <div className="mt-4 p-6 bg-white shadow-lg rounded-lg dark:bg-black">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4 dark:text-white">
                  Class
                </h2>
                <textarea
                  value={classification}
                  readOnly
                  rows="4"
                  className="w-full p-4 border border-gray-300 rounded-lg resize-none text-gray-700 dark:bg-black dark:text-white"
                />
                <h2 className="text-2xl font-semibold text-gray-800 mb-4 dark:text-white">
                  Reason
                </h2>

                <textarea
                  value={classificationReason}
                  readOnly
                  rows="10"
                  className="w-full p-4 border border-gray-300 rounded-lg resize-none text-gray-700 dark:bg-black dark:text-white"
                />

                {/* Download Button */}
                <button
                  className="mt-4 bg-green-600 text-white font-medium px-5 py-3 rounded-md hover:bg-green-700 transition duration-300"
                  onClick={handleDownloadClassify}
                >
                  Download Classification
                </button>
              </div>
            )}
          </div>
        </div>
      );
    } else if (activeSection === "DocumentSummarization") {
      return (
        <div className="flex min-h-screen max-h-max bg-gray-100 dark:bg-[#222] overflow-hidden">
          <div className="flex-1 p-6 py-4">
            <h1 className="text-3xl font-semibold text-gray-800 mb-4 dark:text-white">
              Document Summarization
            </h1>

            {/* Enhanced File Upload Section with Drag & Drop */}
            <div
              className={`mb-4 border-4 border-dashed rounded-lg p-6 text-center transition-colors 
           ${dragActive ? "border-blue-600 bg-blue-50" : "border-gray-300"} 
           ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
              style={{
                width: "100%",
                height: "300px",
                pointerEvents: loading ? "none" : "auto",
              }} // Disable interaction when loading
              onDragOver={loading ? null : handleDragOver}
              onDragLeave={loading ? null : handleDragLeave}
              onDrop={loading ? null : handleDrop}
            >
              <input
                id="fileUpload1"
                type="file"
                className="hidden dark:text-white"
                onChange={loading ? null : handleFileUpload} // Disable file selection
                disabled={loading} // Disable input field
              />
              <label htmlFor="fileUpload1" className="block h-full">
                <p className="text-lg text-gray-700 font-medium mb-12 dark:text-white">
                  {loading
                    ? "Processing..."
                    : "Drag & drop a document (pdf format) here, or "}
                  {!loading && (
                    <span className="text-blue-600 underline">browse</span>
                  )}
                </p>
                {/* <FontAwesomeIcon icon={faArrowUpFromBracket} /> */}
                <i className="fa-solid fa-file fa-7x "></i>
                {file && !loading && (
                  <p className="mt-3 text-gray-600 text-sm sm:text-base max-w-xs sm:max-w-sm mx-auto overflow-hidden text-ellipsis whitespace-nowrap border border-gray-100 p-2 rounded-md dark:text-white">
                    Uploaded: <strong>{file.name}</strong> (
                    {(file.size / 1024).toFixed(2)} KB)
                  </p>
                )}
              </label>
            </div>

            {/* Summarize Button */}
            <button
              className={`bg-blue-600 text-white font-medium px-5 py-3 rounded-md hover:bg-blue-700 transition duration-300 ${
                loading ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-700"
              }`}
              onClick={handleSummarize}
              disabled={loading}
            >
              {loading ? "Summarizing..." : "Summarize Document"}
            </button>
            {/* Display Loading Indicator */}
            {loading && (
              <div className="mt-8 p-6 bg-white shadow-lg rounded-lg text-center dark:bg-black">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4 dark:text-white">
                  Processing...
                </h2>
                <p className="text-gray-600 dark:text-white">
                  Please wait while the document is being summarized.
                </p>
              </div>
            )}

            {/* Display Error Message if Fetch Fails */}
            {!loading && summarizationError && (
              <div className="mt-8 p-6 bg-red-100 shadow-lg rounded-lg text-center border border-red-500">
                <h2 className="text-2xl font-semibold text-red-700 mb-4">
                  Error
                </h2>
                <p className="text-red-600">{summarizationError}</p>
              </div>
            )}

            {/* Display Summary in Textarea */}
            {!loading && !summarizationError && summary && (
              <div className="mt-8 p-6 bg-white shadow-lg rounded-lg dark:bg-black">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4 dark:text-white">
                  Summary
                </h2>
                <textarea
                  value={summary}
                  readOnly
                  rows="14"
                  className="w-full p-4 border border-gray-300 rounded-lg resize-none text-gray-700 dark:bg-black dark:text-white"
                />
                {/* Download Button */}
                <button
                  className="mt-4 bg-green-600 text-white font-medium px-5 py-3 rounded-md hover:bg-green-700 transition duration-300"
                  onClick={handleDownloadSummary}
                >
                  Download Summary
                </button>
              </div>
            )}
          </div>
        </div>
      );
    } else if (activeSection === "DocumentQA") {
      return <DocumentQA />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row bg-gray-100 pt-[-60px] dark:bg-[#222] dark:text-white overflow-y-auto">
      <div className="flex md:hidden bg-black text-white py-4 px-4 justify-start items-center">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-white text-2xl "
        >
          ☰
        </button>
        {/* <h1 className="text-lg font-semibold">Admin Panel</h1> */}
      </div>

      {/* Sidebar for desktop */}
      <div className="hidden md:flex w-64 bg-black text-white py-4 px-1 flex-col justify-between mt-[1.5px]">
        <ul className="mt-1 space-y-1">
          <li
            className="py-3 px-2 cursor-pointer hover:bg-gray-700 rounded-md"
            onClick={() => setActiveSection("MyProfile")}
          >
            My Profile
          </li>
          <li
            className="py-3 px-2 cursor-pointer hover:bg-gray-700 rounded-md"
            onClick={() => setActiveSection("DocUploaded")}
          >
            Uploaded Document
          </li>
          <li
            className="py-3 px-2 cursor-pointer hover:bg-gray-700 rounded-md"
            onClick={() => setActiveSection("Uploadnew")}
          >
            Upload New Document
          </li>
          <li
            className="py-3 px-2 cursor-pointer hover:bg-gray-700 rounded-md"
            onClick={() => setActiveSection("DocumentClass")}
          >
            Quick Classify
          </li>
          <li
            className="py-3 px-2 cursor-pointer hover:bg-gray-700 rounded-md"
            onClick={() => setActiveSection("DocumentSummarization")}
          >
            Quick Summarize
          </li>
          <li
            className="py-3 px-2 cursor-pointer hover:bg-gray-700 rounded-md"
            onClick={() => setActiveSection("DocumentQA")}
          >
            Q&A Chatbot
          </li>
        </ul>

        <h1 className="text-center text-sm">
          &copy; Legal AI {new Date().getFullYear()}
        </h1>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-[60px] w-full h-full z-50 bg-black transform ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 flex flex-col`}
      >
        <div className="flex justify-between items-center p-4 text-white">
          {/* <h1 className="text-lg font-semibold">Admin Panel</h1> */}
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-white text-2xl"
          >
            ✖
          </button>
        </div>
        <ul className="mt-4 space-y-4 px-4 text-white">
          <li
            className="cursor-pointer"
            onClick={() => handleMenuOptionClick("MyProfile")}
          >
            My Profile
          </li>
          <li
            className="cursor-pointer"
            onClick={() => handleMenuOptionClick("DocUploaded")}
          >
            Uploaded Documents
          </li>
          <li
            className="cursor-pointer"
            onClick={() => handleMenuOptionClick("Uploadnew")}
          >
            Upload New Document
          </li>
          <li
            className="cursor-pointer"
            onClick={() => handleMenuOptionClick("DocumentClass")}
          >
            Quick Classify
          </li>
          <li
            className="cursor-pointer"
            onClick={() => handleMenuOptionClick("DocumentSummarization")}
          >
            Quick Summarize
          </li>
          <li
            className="cursor-pointer"
            onClick={() => handleMenuOptionClick("DocumentQA")}
          >
            Q&A Chatbot
          </li>
        </ul>
      </div>

      <div className="flex-1 min-h-[626px]">
        <div className="h-full max-h-[calc(100vh-69px)] overflow-y-auto">
          {showChangePasswordModal && renderChangePasswordModal()}
          {showEditDetailsModal && renderEditDetailsModal()}
          {!showChangePasswordModal && !showEditDetailsModal && renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AdminHome1;
