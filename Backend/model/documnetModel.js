import mongoose from "mongoose";

const DocumentSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  serialnum: {
    type: String,
    required: true,
    unique: true,
  },
  content: {
    type: String,
    required: true,
  },
  summary: {
    type: String,
    required: true,
  },
  Class: {
    type: String,
    required: true,
  },
  ClassificationReason:{
    type: String,
    required: true,
  },
  adminid: {
    type: String,
    required: true,
  },
  uploadDate: {
    type: String,
    required: true,
    // default: Date.now(),
  },
  pdfUrl:{
    type: String,
    required: true,
  },
  filekey:{
    type:String,
    required:true,
  }
});

// DocumentSchema.pre("save", function (next) {
//   if (typeof this.Class === "string") {
//     this.Class = this.Class
//       .split("\n") // Split by newline character
//       .map(item => item.trim()) // Trim spaces before and after each item
//       .filter(item => item.length > 0); // Remove any empty strings
//   }

//   console.log(typeof this.Class);
//   next();
// });

const Document = mongoose.model("Document", DocumentSchema);

export default Document;
