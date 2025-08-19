import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Autocomplete, TextField } from "@mui/material";
import Hero_Vdo1 from "../../public/Hero_Vdo1.mp4";
import {Download } from "lucide-react";
import { jsPDF } from "jspdf"; // Import jsPDF

const ExplorePage = () => {
  const navigate = useNavigate();
  const [uploadedDocuments, setDocuments] = useState([]);
  const [filteredDocuments, setFilteredDocuments] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedClassType, setSelectedClassType] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("A-Z");
  

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const res = await axios.post("http://localhost:4001/user/Documents");
        if (res.data) {
          setDocuments(res.data.docs);
          setFilteredDocuments(res.data.docs);
        }
      } catch (err) {
        console.error(err.response || err.message);
      }
    };

    fetchDocuments();
  }, []);
  useEffect(() => {
    handleSearch();
  }, [startDate, endDate, sortOrder]);
  
  

  const stripHTML = (html) => {
    const doc = new DOMParser().parseFromString(html, "text/html");
    return doc.body.textContent || "";
  };

  
const caseTypes = ["All", "Criminal", "Civil", "Constitutional"];

const handleSearch = () => {
  let filtered = [...uploadedDocuments];

  // Filter by Class Type
  if (selectedClassType && selectedClassType !== "All") {
    filtered = filtered.filter((doc) => {
      const docClassTypes = stripHTML(doc.Class)
        .toLowerCase()
        .replace(/\s+/g, ""); // Remove whitespaces

      return docClassTypes.includes(selectedClassType.toLowerCase());
    });
  }

  // Filter by Date Range
  if (startDate && endDate) {
    filtered = filtered.filter((doc) => {
      const docDate = new Date(doc.uploadDate);
      return docDate >= new Date(startDate) && docDate <= new Date(endDate);
    });
  }

  // Filter by Search Query (strict exact match)
  if (searchQuery) {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    filtered = filtered.filter((doc) => {
      const normalizedTitle = doc.title.trim().toLowerCase();
      return normalizedTitle === normalizedQuery;
    });
  }

  // Sort Documents
  if (sortOrder) {
    filtered.sort((a, b) => {
      const titleA = a.title.toLowerCase();
      const titleB = b.title.toLowerCase();
      return sortOrder === "A-Z"
        ? titleA.localeCompare(titleB)
        : titleB.localeCompare(titleA);
    });
  }

  // Update the filtered documents
  setFilteredDocuments(filtered);
};


  const handleViewMore = (doc) => {
    const newTab = window.open(`/document-details/${doc._id}`, "_blank");
    newTab.focus();
  };
  function orignalPDF(doc) {
    // console.log(doc,"abhi");
    // const link = `http://localhost:4001/files/${doc.title}.pdf`;
    // console.log(link,"abc");
    const newTab = window.open(
      doc.pdfUrl,
      "_blank"
    );
    newTab.focus();
  };

  function handleDownloadPDF (doc1){
      console.log(doc1);
        const doc = new jsPDF();
    
        // Define margins and styles
        const margin = 10;
        const topMargin = 20;
        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        let currentY = topMargin;
    
        // Title Section
        doc.setFont("helvetica", "bold");
        doc.setFontSize(16);
        doc.text(`Title: ${doc1.title || "Untitled"}`, margin, currentY);
        currentY += 10;
    
        // Metadata Section
        doc.setFont("helvetica", "bold");
        doc.setFontSize(12);
        doc.text("Class:", margin, currentY);
        currentY += 10;
        doc.setFont("helvetica", "normal");
    
        const classText = stripHTML(doc1.Class || "Not Classified");
        const classLines = doc.splitTextToSize(classText, pageWidth - margin * 2);
    
        classLines.forEach((line) => {
          if (currentY + 10 > pageHeight - margin) {
            doc.addPage();
            currentY = topMargin;
          }
          doc.text(line, margin, currentY);
          currentY += 10;
        });
    
    
        doc.setFont("helvetica", "bold");
        doc.setFontSize(12);
        doc.text("ClassificationReason:", margin, currentY);
        currentY += 10;
        doc.setFont("helvetica", "normal");
    
    const classificationReason = stripHTML(doc1.ClassificationReason || "Not Classified");
    const classificationLines = doc.splitTextToSize(classificationReason, pageWidth - margin * 2);
    
    classificationLines.forEach((line) => {
      if (currentY + 10 > pageHeight - margin) {
        doc.addPage();
        currentY = topMargin;
      }
      doc.text(line, margin, currentY);
      currentY += 10;
    });
    
        doc.setFont("helvetica", "bold");
        doc.text("Upload Date:", margin, currentY);
        doc.setFont("helvetica", "normal");
        doc.text(new Date(doc1.uploadDate).toLocaleDateString() || "Not Available", margin + 32, currentY);
        currentY += 10;
    
        // Summary Section
        doc.setFont("helvetica", "bold");
        doc.text("Summary:", margin, currentY);
        currentY += 10;
        doc.setFont("helvetica", "normal");
        const summary = stripHTML(doc1.summary || "No summary available.");
        const summaryLines = doc.splitTextToSize(summary, pageWidth - margin * 2);
        summaryLines.forEach((line) => {
          if (currentY + 10 > pageHeight - margin) {
            doc.addPage();
            currentY = topMargin;
          }
          doc.text(line, margin, currentY);
          currentY += 10;
        });
    
        // Content Section
        doc.setFont("helvetica", "bold");
        doc.text("Content:", margin, currentY);
        currentY += 10;
        doc.setFont("helvetica", "normal");
        const content = stripHTML(doc1.content || "No content available.");
        const contentLines = doc.splitTextToSize(content, pageWidth - margin * 2);
        contentLines.forEach((line) => {
          if (currentY + 10 > pageHeight - margin) {
            doc.addPage();
            currentY = topMargin;
          }
          doc.text(line, margin, currentY);
          currentY += 10;
        });
    
        // Footer with Page Numbers
        const totalPages = doc.internal.getNumberOfPages();
        for (let i = 1; i <= totalPages; i++) {
          doc.setPage(i);
          doc.setFontSize(10);
          doc.text(`Page${i} of ${totalPages}`, pageWidth / 2, pageHeight - margin, { align: "center" });
        }
    
        // Save the PDF
        doc.save(`${doc1.title || "Document"}.pdf`);
    
      };
  
 


  return (
    <div className="bg-gray-100 text-gray-900">
      <header className="bg-blue-800 text-white">
      
        <div className="hero min-h-[470px] relative">
          <video
            autoPlay
            loop
            muted
            className="absolute top-0 left-0 w-full h-full object-cover"
          >
            <source src={Hero_Vdo1} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="hero-overlay bg-opacity-60"></div>
          <div className="w-full hero-content text-neutral-content text-center relative z-10">
            <div className="w-[90%] md:w-[80%] mx-auto px-4 py-4 text-center">
              <h1 className="text-2xl md:text-4xl font-bold mb-4">
                Explore Legal Documents.
              </h1>
              <p className="text-sm md:text-lg text-center mb-6">
                Access summarized and classified legal documents.
              </p>
              

              <div className="flex flex-col items-center space-y-4 w-full mx-auto">
                
                <div className="flex items-center w-full space-x-[1px]">
                  
                  <select
                    className="px-2 py-2 text-gray-800 border border-gray-300 rounded-l-md bg-gray-200 h-full text-xs sm:text-sm sm:px-4 sm:py-4"
                    value={selectedClassType}
                    onChange={(e) => setSelectedClassType(e.target.value)}
                    
                  
                  >
                    <option value="All">All</option>
                    <option value="Civil">Civil Case</option>
                    <option value="Criminal">
                      Criminal Case
                    </option>
                    <option value="Constitutional">
                      
                       Constitutional Case
                     </option>
                  </select>

                  
                    <div className="w-full bg-white">
                      <Autocomplete
                        id="custom-input-demo"
                        freeSolo
                        options={uploadedDocuments.map((doc) => doc.title.trim())}
                        renderInput={(params) => (
                          <div ref={params.InputProps.ref} className="w-full">
                            <TextField
                              {...params}
                              placeholder="Search for articles, authors, or topics..."
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value.trim())} // Update only the searchQuery state
                              
                              variant="outlined"
                              sx={{
                                '& .MuiOutlinedInput-root': {
                                  padding: '2px',
                                  fontSize: '12px',
                                  '@media (min-width: 640px)': {
                                    padding: '8.20px',
                                    fontSize: '16px',
                                  },
                                },
                              }}
                              className="w-full text-xs sm:text-sm border-gray-300 focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        )}
                        onInputChange={(event, value) => setSearchQuery(value.trim())}
                      />
                    </div>


                  <button
                    type="button"
                    onClick={handleSearch}
                    className="bg-orange-500 text-white px-2 py-[10.5px] text-xs sm:px-4 sm:py-[19.2px] rounded-r-md hover:bg-orange-600"
                  >
                    <i className="fa fa-search"></i>
                  </button>
                </div>

                <div className="flex flex-col md:flex-row md:space-x-4 space-y-2 md:space-y-0">
                  <div>
                    <label className="block text-white text-sm md:text-base">
                      Start Date
                    </label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      
                        
                      onFocus={(e) => e.target.showPicker()}
                      className="px-4 py-2 text-gray-800 border border-gray-300 rounded-md w-full"
                    />
                    
                  </div>

                  <div>
                    <label className="block text-white text-sm md:text-base">
                      End Date
                    </label>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      onFocus={(e) => e.target.showPicker()}
                      
                      className="px-4 py-2 text-gray-800 border border-gray-300 rounded-md w-full"
                      
                    />
                  </div>

                  <div>
                    <label className="block text-white text-sm md:text-base">
                      Sort By
                    </label>
                    <select
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value)}
                      className="px-4 py-2 text-gray-800 border border-gray-300 rounded-md w-full"
                      
                    
                    >
                      <option value="A-Z">A-Z</option>
                      <option value="Z-A">Z-A</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      
      </header>

      <main>
  <div className="p-6 bg-white shadow-lg dark:bg-[#222] shadow-md p-8">
  <div className="mb-6 text-xl font-semibold text-gray-800 dark:text-white">
    Total Documents Uploaded: {filteredDocuments.length}
  </div>
    {filteredDocuments.length > 0 ? (
      <div className="space-y-6">
      {filteredDocuments.map((doc) => (
        <div
          key={doc._id}
          className="bg-gray-100 p-6 rounded-lg shadow-md flex flex-col dark:bg-black relative"
        >
          {/* Download Buttons - Top Right */}
          <div className="absolute top-3 right-3 flex space-x-2">
            {/* Download Button */}
            <div className="relative group">
              <button
                onClick={() => handleDownloadPDF(doc)}
                className="bg-gray-300 dark:bg-gray-800 text-gray-700 dark:text-white p-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-700 transition flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8"
              >
                <Download className="w-3 sm:w-4 h-3 sm:h-4" />
              </button>
              <span className="absolute bottom-full mb-1 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition">
                Uploaded doc
              </span>
            </div>
    
            {/* Original PDF Button */}
            <div className="relative group">
              <button
                onClick={() => orignalPDF(doc)}
                className="bg-gray-300 dark:bg-gray-800 text-gray-700 dark:text-white p-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-700 transition flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8"
              >
                <Download className="w-3 sm:w-4 h-3 sm:h-4" />
              </button>
              <span className="absolute bottom-full mb-1 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition">
                Original doc
              </span>
            </div>
          </div>
    
          {/* Document Details */}
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
            {doc.title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-white">
            <strong>Uploaded Date:</strong> {doc.uploadDate}
          </p>
          <p className="text-sm text-gray-700 dark:text-white">
            <strong>Class:</strong> {stripHTML(doc.Class) || "Unclassified"}
          </p>
          <p className="text-sm text-gray-700 dark:text-white line-clamp-2 overflow-hidden text-ellipsis">
            <strong>Summary:</strong> {stripHTML(doc.summary) || "No summary available."}
          </p>
    
          {/* View More Button */}
          <div className="flex justify-start">
            <button
              onClick={() => handleViewMore(doc)}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 mt-4"
            >
              View More
            </button>
          </div>
        </div>
      ))}
    </div>
    
    ) : (
      <div className="text-center text-gray-500 dark:text-white">
        No document available
      </div>
    )}
  </div>
</main>



    </div>
  );
};

export default ExplorePage;