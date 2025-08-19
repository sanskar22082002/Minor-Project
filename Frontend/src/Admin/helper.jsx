 <div className="flex min-h-screen max-h-max bg-gray-100 dark:bg-[#222]">
  <div className="flex-1 p-4 sm:p-6">
    <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 dark:text-white mb-4 sm:mb-6">
      Documents Uploaded
    </h2>

    <div className="bg-gray-100 dark:bg-black p-3 sm:p-4 rounded-lg shadow-md w-full sm:max-w-[1150px] mx-auto mb-4 sm:mb-6">
      {/* Filters Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Case Type Dropdown */}
        <div className="flex flex-col space-y-1">
          <label className="text-gray-700 dark:text-gray-300 text-sm font-medium">
            Case Type:
          </label>
          <select
            className="px-3 py-2 border border-gray-300 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white text-sm focus:ring focus:ring-blue-300"
            value={selectedClassType}
            onChange={(e) => setSelectedClassType(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Civil">Civil</option>
            <option value="Criminal">Criminal</option>
            <option value="Constitutional">Constitutional</option>
          </select>
        </div>

        {/* Sort By Dropdown */}
        <div className="flex flex-col space-y-1">
          <label className="text-gray-700 dark:text-gray-300 text-sm font-medium">
            Sort By:
          </label>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white text-sm focus:ring focus:ring-blue-300"
          >
            <option value="A-Z">A-Z</option>
            <option value="Z-A">Z-A</option>
          </select>
        </div>

        {/* Date Range Inputs */}
        <div className="flex flex-wrap gap-4">
          <div className="flex flex-col">
            <label className="text-gray-700 dark:text-gray-300 text-sm font-medium">
              Start Date:
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white text-sm focus:ring focus:ring-blue-300"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-gray-700 dark:text-gray-300 text-sm font-medium">
              End Date:
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white text-sm focus:ring focus:ring-blue-300"
            />
          </div>
        </div>
      </div>

      {/* Total Documents Display */}
      <div className="mt-4 sm:mt-6 text-sm sm:text-lg font-semibold text-gray-700 dark:text-gray-200 text-center">
        📄 Total Documents Uploaded:{" "}
        <span className="text-blue-500">{filteredDocuments.length}</span>
      </div>
    </div>

    {filteredDocuments.length > 0 ? (
      <div className="grid grid-cols-1 sm:grid-cols-1 gap-4">
        {filteredDocuments.map((doc) => (
          <div
            key={doc.id}
            className="bg-gray-100 dark:bg-black p-3 sm:p-4 rounded-lg shadow-md w-full sm:max-w-[1150px] mx-auto relative"
          >
            {/* Buttons on Top-Right */}
            <div className="absolute top-2 right-2 flex gap-2">
              <button
                className="bg-gray-300 dark:bg-gray-800 text-gray-700 dark:text-white p-1 sm:p-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-700 transition flex items-center justify-center w-6 sm:w-8 h-6 sm:h-8"
                onClick={() => {
                  setSelectedDocument(doc);
                  setShowEditDetailsModal(true);
                }}
              >
                <Pencil className="w-3 sm:w-4 h-3 sm:h-4" />
              </button>

              <button
                onClick={() => handleDelete(doc._id)}
                className="bg-gray-300 dark:bg-gray-800 text-gray-700 dark:text-white p-1 sm:p-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-700 transition flex items-center justify-center w-6 sm:w-8 h-6 sm:h-8"
              >
                <Trash2 className="w-3 sm:w-4 h-3 sm:h-4" />
              </button>
                {/* Download Buttons */}
                <div className="relative group">
                      <button
                        onClick={()=>handleDownloadPDF(doc)}
                        className="bg-gray-300 dark:bg-gray-800 text-gray-700 dark:text-white p-2 rounded-md hover:bg-gray-400 dark:hover:bg-gray-700 transition flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8"
                      >
                        <Download className="w-3 sm:w-4 h-3 sm:h-4" />
                      </button>
                      <span className="absolute bottom-full mb-1 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition">
                        Uploaded doc
                      </span>
                 </div>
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

            {/* Document Title and Date */}
            <div className="mb-2">
              <h3 className="text-sm sm:text-lg font-semibold text-gray-800 dark:text-white truncate w-full sm:w-[1050px]">
                {doc.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-white truncate w-full sm:w-[1050px]">
                <strong>Class:</strong> {stripHTML(doc.Class) || "Unclassified"}
              </p>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-white truncate w-full sm:w-[1050px]">
                <strong>Summary:</strong> {stripHTML(doc.summary) || "No summary available."}
              </p>
              <p className="text-xs sm:text-sm text-gray-700 dark:text-white truncate w-full sm:w-[1050px]">
                <strong>Upload date:</strong> {stripHTML(doc.uploadDate) || "No date available."}
              </p>
            </div>

            {/* Buttons Section */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full gap-2">
              <button
                onClick={() => handleViewMore(doc)}
                className="bg-blue-600 text-white px-3 sm:px-4 py-2 rounded-md hover:bg-blue-700 transition duration-300 w-full sm:w-auto text-xs sm:text-sm"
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

  {showEditDetailsModal && renderEditDetailsModal()}
</div>