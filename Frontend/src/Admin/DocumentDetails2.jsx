import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import jsPDF from "jspdf";
import { useLayoutEffect } from "react";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
;



const DocumentDetails2 = () => {

  const { id } = useParams();
  const [document, setDocument] = useState(null);

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useLayoutEffect(() => {
    const htmlElement = window.document.documentElement;
    if (htmlElement) {
      htmlElement.classList.toggle("dark", darkMode);
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    }
  }, [darkMode]);
  

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const fetchDocument1 = async () => {
    const document = {
      docid: id,
    };

    await axios
      .post("http://localhost:4001/admin//getDocById", document)
      .then((res) => {
        if (res.data) {
          setDocument(res.data.document);
          console.log(res.data.document);
        }
      })
      .catch((err) => {
        if (err.response) {
          console.error(err);
        }
      });
  };

  useEffect(() => {
    // const fetchDocument = async () => {
    //   try {
    //     const res = await axios.get(http://localhost:4001/admin/adminDocumentsUploadeds/${id});
    //     setDocument(res.data);
    //   } catch (err) {
    //     console.error("Error fetching document details:", err.message);
    //   }
    // };

    fetchDocument1();
  }, [id]);

  if (!document) return <div className="text-center text-gray-500">Loading...</div>;

  const handleOrignalPDF = (document) => {
    const newTab = window.open(
      document.pdfUrl,
      "_blank"
    );
    newTab.focus();
  };

  const handleDownloadPDF = () => {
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
    doc.text(`Title: ${document.title || "Untitled"}`, margin, currentY);
    currentY += 10;

    // Metadata Section
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Class:", margin, currentY);
    currentY += 10;
    doc.setFont("helvetica", "normal");

    const classText = stripHTML(document.Class || "Not Classified");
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

const classificationReason = stripHTML(document.ClassificationReason || "Not Classified");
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
    doc.text(new Date(document.uploadDate).toLocaleDateString() || "Not Available", margin + 32, currentY);
    currentY += 10;

    // Summary Section
    doc.setFont("helvetica", "bold");
    doc.text("Summary:", margin, currentY);
    currentY += 10;
    doc.setFont("helvetica", "normal");
    const summary = stripHTML(document.summary || "No summary available.");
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
    const content = stripHTML(document.content || "No content available.");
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
    doc.save(`${document.title || "Document"}.pdf`);

  };

 const stripHTML = (html) => {
  const doc = new DOMParser().parseFromString(html, "text/html");
  let textContent = doc.body.textContent || "";

  // Convert headings (remove # but keep spacing)
  textContent = textContent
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
    .trim();

  return textContent;
};

  return (
   
    <div className="container mx-auto p-6 dark:bg-black">
      <div className="bg-white shadow-md rounded-lg p-6 dark:bg-[#222]">
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 mb-4">
  {/* Title */}
  <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
    {document.title}
  </h1>

  {/* Buttons Container */}
  <div className="flex items-center gap-2 sm:gap-4 ml-auto">
    {/* Dark Mode Toggle */}
    <button
      onClick={toggleDarkMode}
      className="p-1 sm:p-2 bg-gray-200 dark:bg-gray-700 rounded-full"
    >
      {darkMode ? <SunIcon className="w-4 h-4 sm:w-5 sm:h-5" /> : <MoonIcon className="w-4 h-4 sm:w-5 sm:h-5" />}
    </button>

    {/* Download PDF */}
    <button
      onClick={handleDownloadPDF}
      className="bg-blue-500 text-white text-sm sm:text-base px-3 py-1 sm:px-6 sm:py-2 rounded-md hover:bg-blue-600 focus:outline-none"
    >
      Download PDF
    </button>

    {/* Original PDF */}
    <button
      onClick={() => handleOrignalPDF(document)}
      className="bg-blue-500 text-white text-sm sm:text-base px-3 py-1 sm:px-6 sm:py-2 rounded-md hover:bg-blue-600 focus:outline-none"
    >
      Original PDF
    </button>
  </div>
</div>

        <div className="bg-gray-50 p-4 rounded-md shadow-sm mb-4 dark:bg-black">
        <p className="text-lg text-gray-600 mb-2 dark:text-white w-full break-words">
          <strong>Class:</strong> {stripHTML(document.Class) || "Not Classified"}
        </p>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-md shadow-sm mb-4 dark:bg-black">
          <strong className="text-xl text-gray-700 dark:text-white">Classification Reason:</strong>
          <p className="text-gray-600 mt-2 dark:text-white w-full break-words">{stripHTML(document.ClassificationReason)}</p>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-md shadow-sm mb-4 dark:bg-black">
        
          <p className="text-lg text-gray-600 mb-4 dark:text-white">
            <strong>Upload Date:</strong> {new Date(document.uploadDate).toLocaleDateString()}
          </p>

          
        </div>

        {/* Summary Section */}
        <div className="bg-gray-50 p-4 rounded-md shadow-sm mb-4 dark:bg-black ">
          <strong className="text-xl text-gray-700 dark:text-white">Summary:</strong>
          <p className="text-gray-600 mt-2 dark:text-white w-full break-words">{stripHTML(document.summary)}</p>
        </div>

        {/* Content Section */}
        <div className="bg-gray-50 p-4 rounded-md shadow-sm mb-6 dark:bg-black">
          <strong className="text-xl text-gray-700 dark:text-white">Content:</strong>
          <p className="text-gray-600 mt-2 dark:text-white  w-full break-words">{stripHTML(document.content)}</p>
        </div>

        </div>
        
    </div>
  );
};

export default DocumentDetails2;