import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import fs from "fs";

import userRoute from "./route/userRoute.js";
import adminRoute from "./route/adminRoute.js";
import bodyParser from "body-parser";
import multer from "multer";

import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
} from "@aws-sdk/client-s3";

const app = express();
const __dirname = path.resolve();
app.use(bodyParser.json({ limit: "200mb" }));
app.use(bodyParser.urlencoded({ extended: true, limit: "200mb" }));
app.use(cors());
app.use(express.json({ limit: "200mb" })); // Ensure all middleware has the correct limit
app.use(express.urlencoded({ extended: true, limit: "200mb" }));

// Serve static files from the Frontend build directory
// app.use(express.static(path.join(__dirname, "../Frontend/dist")));

// // Route all undefined routes to the index.html in the dist directory (SPA support)
// app.get("*", (req, res) => {
//   res.sendFile(path.join(__dirname, "../Frontend/dist/index.html")); // Ensuring correct path to index.html
//  });

app.use((err, req, res, next) => {
  if (err.type === "entity.too.large") {
    return res
      .status(413)
      .json({ message: "❌ Payload Too Large. Reduce file size." });
  }
  next(err);
});
dotenv.config();
const PORT = process.env.PORT || 4000;
const URI = process.env.MongoDBURI;

// Connect to MONGODB

try {
  mongoose.connect(URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  console.log("Connected to MongoDB");
} catch (error) {
  console.log("Error: ", error);
}

// multer-------------------------------------------------------------------------------------------

// app.use("/files", express.static("files"));

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "./files");
//   },
//   filename: function (req, file, cb) {
//     // cb(null, file.originalname);

//     const title = req.body.title;
//     const formattedTitle = title.replace(/ /g, "_");
//     cb(null, formattedTitle + ".pdf");
//   },
// });

// const upload = multer({ storage: storage });

// app.post("/upload-pdf", upload.single("file"), async (req, res) => {
//   console.log(req.file);
//   res.send("File uploaded successfully!");
// });


// AWS S3 Client Configuration
const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

// Multer for file uploads (temporary in-memory storage)
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// API Endpoint to Upload PDF to S3
app.post("/upload-pdf", upload.single("file"), async (req, res) => {
  const file = req.file;
  if (!file) return res.status(400).json({ error: "No file uploaded" });

  const s3Params = {
    Bucket: process.env.AWS_S3_BUCKET_NAME,
    Key: `uploads/${Date.now()}-${file.originalname}`,
    Body: file.buffer,
    ContentType: file.mimetype,
  };

  try {
    await s3.send(new PutObjectCommand(s3Params));
    const fileUrl = `https://${process.env.AWS_S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${s3Params.Key}`;

    res.json({ message: "File uploaded successfully", pdf: fileUrl, filekey: s3Params.Key });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});







//   deleting pdf-----------------------------------------------------------------------------------------------------------------------------------------

// app.post("/delete-pdf", (req, res) => {
//   const { filename } = req.body;

//   if (!filename) {
//     return res.status(400).json({ error: "Filename is required!" });
//   }

//   const filePath = path.join(__dirname, "files", filename + ".pdf");

//   fs.unlink(filePath, (err) => {
//     if (err) {
//       console.error("Error deleting file:", err);
//       return res.status(500).json({ error: "Failed to delete the file!" });
//     }
//     res.json({ message: "File deleted successfully!" });
//   });
// });

// defining Routes

app.use("/user", userRoute);
app.use("/admin", adminRoute);

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
