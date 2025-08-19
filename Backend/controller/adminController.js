import Admin from "../model/adminModel.js";
import Document from "../model/documnetModel.js";
import bcryptjs from "bcryptjs";
import dotenv from "dotenv";
dotenv.config();
// import multer from "multer";

// // Set storage options for multer (you can store files in memory or on disk)
// const storage = multer.memoryStorage(); // File stored in memory or you can use diskStorage

// const upload = multer({
//   storage,
//   limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit for file uploads
// }).single("file"); // 'file' is the field name in the form

export const signup = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      dob,
      gender,
      aadhaar,
      profession,
      organisation,
      password,
    } = req.body;
    const admin = await Admin.findOne({ email });
    const admin1 = await Admin.findOne({ aadhaar });
    if (admin || admin1) {
      return res.status(400).json({ message: "Admin already exists" });
    }
    // hasing password
    const hashPassword = await bcryptjs.hash(password, 10);
    const createdAdmin = new Admin({
      name: name,
      email: email,
      phone: phone,
      dob: dob,
      gender: gender,
      aadhaar: aadhaar,
      profession: profession,
      organisation: organisation,
      password: hashPassword,
    });
    await createdAdmin.save();
    res.status(201).json({ message: "Admin created successfully" });
  } catch (error) {
    console.log("Error:" + error.message);
    res.status(500).json({ message: "Internal Server error" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(400).json({ message: "Invalid Email" });
    } else {
      const isMatch = await bcryptjs.compare(password, admin.password);

      if (!isMatch) {
        return res.status(400).json({ message: "Invalid Password" });
      } else {
        res.status(200).json({
          message: "Login successful",
          admin: {
            id: admin._id,
            name: admin.name,
            email: admin.email,
            phone: admin.phone,
            dob: admin.dob.toLocaleDateString("en-GB"),
            gender: admin.gender,
            aadhaar: admin.aadhaar,
            profession: admin.profession,
            organisation: admin.organisation,
            registeredDate: admin.registeredDate
              .toLocaleDateString("en-GB")
              .replace(/\//g, "-"),
            docUploaded: admin.docUploaded,
          },
        });
      }
    }
  } catch (error) {
    console.log("Error: " + error.message);
    res.status(500).json({ message: "Internal Server error" });
  }
};

export const uploadDocs = async (req, res) => {
  try {
    const {
      title,
      serialnum,
      content,
      summary,
      Class,
      ClassificationReason,
      adminid,
      uploadDate,
      pdfUrl,
      filekey,
    } = req.body;
    const admin = await Document.findOne({ title });
    const admin1 = await Document.findOne({ serialnum });
    if (admin) {
      return res
        .status(400)
        .json({ message: "Document with the same title already exists." });
    } else if (admin1) {
      return res
        .status(400)
        .json({
          message: "Document with the same serial number already exists.",
        });
    }

    const createdDocument = new Document({
      title: title,
      serialnum: serialnum,
      content: content,
      summary: summary,
      Class: Class,
      ClassificationReason: ClassificationReason,
      adminid: adminid,
      uploadDate: uploadDate,
      pdfUrl: pdfUrl,
      filekey: filekey,
    });
    await createdDocument.save();
    res.status(201).json({ message: "Document Uploaded successfully" });
  } catch (error) {
    console.log("Error:" + error.message);
    res.status(500).json({ message: "Internal Server error" });
  }
};

export const getDocs = async (req, res) => {
  try {
    const { adminid } = req.body;
    // const admin = await Admin.findOne({ email });
    const docs = await Document.find({ adminid });
    // const isMatch = await bcryptjs.compare(password, admin.password);
    if (!docs) {
      return res
        .status(400)
        .json({ message: "No documents uploaded by the Admin." });
    } else {
      res.status(200).json({
        message: "Retrieved documents successfully",
        numofDocuments: docs.length,
        docs: docs,
      });
    }
  } catch (error) {
    console.log("Error: " + error.message);
    res.status(500).json({ message: "Internal Server error" });
  }
};

export const changePass = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      dob,
      gender,
      aadhaar,
      profession,
      organisation,
      currentpass,
      newpassword,
      confirmPassword,
    } = req.body;
    const admin = await Admin.findOne({ email });
    const isMatch = await bcryptjs.compare(currentpass, admin.password);

    if (admin && isMatch) {
      if (newpassword !== confirmPassword) {
        return res.status(400).json({ message: "New password and Confirm password do not match" });
      }
      // hasing password
      const hashPassword = await bcryptjs.hash(newpassword, 10);
      admin.password = hashPassword;
      admin.name = name;
      admin.email = email;
      admin.phone = phone;
      admin.dob = dob;
      admin.gender = gender;
      admin.aadhaar = aadhaar;
      admin.profession = profession;
      admin.organisation = organisation;

      await admin.save();
      res.status(200).json({ message: "Password changed successfully" });
    } else {
      return res.status(400).json({ message: "Invalid Credentials" });
    }
  } catch (error) {
    console.log("Error:" + error.message);
    res
      .status(500)
      .json({ message: "Internal Server error", error: error.message });
  }
};

export const editDetail = async (req, res) => {
  try {
    const {
      name,
      newemail,
      email,
      phone,
      dob,
      gender,
      aadhaar,
      profession,
      organisation,
      password,
    } = req.body;
    const admin = await Admin.findOne({ email });
    console.log("before is match");
    const isMatch = await bcryptjs.compare(password, admin.password);
    console.log("After is match");
    if (admin && isMatch) {
      if (email !== newemail) {
        admin.email = newemail;
      } else {
        admin.email = email;
      }
      // hasing password
      const hashPassword = await bcryptjs.hash(password, 10);
      // admin.password = hashPassword;
      admin.name = name;
      admin.phone = phone;
      admin.dob = dob;
      admin.gender = gender;
      admin.aadhaar = aadhaar;
      admin.profession = profession;
      admin.organisation = organisation;
      admin.password = hashPassword;

      await admin.save();
      // res.status(200).json({ message: "Details Updated Successfully" });

      res.status(200).json({
        message: "Details Updated Successfully",
        admin: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
          phone: admin.phone,
          dob: admin.dob.toLocaleDateString("en-GB"),
          gender: admin.gender,
          aadhaar: admin.aadhaar,
          profession: admin.profession,
          organisation: admin.organisation,
          registeredDate: admin.registeredDate
            .toLocaleDateString("en-GB")
            .replace(/\//g, "-"),
          docUploaded: admin.docUploaded,
        },
      });
    } else {
      // return res.status(400).json({ message: "Invalid Password" });
      if (!admin){
        return res.status(400).json({ message: "Invalid email" });
      }
      else if(!isMatch){
        return res.status(400).json({ message: "Invalid Password" });
      } else {
        return res.status(400).json({ message: "Invalid Credintials" });
      }
    }
  } catch (error) {
    console.log("Error:" + error.message);
    res
      .status(500)
      .json({ message: "Internal Server error", error: error.message });
  }
};

export const getDocById1 = async (req, res) => {
  try {
    const { docid } = req.body;
    // const admin = await Admin.findOne({ email });
    const doc = await Document.findById(docid);
    // const isMatch = await bcryptjs.compare(password, admin.password);
    if (!doc) {
      return res.status(400).json({ message: "No Document found." });
    } else {
      res.status(200).json({
        message: "Retrieved document successfully",
        document: doc,
      });
    }
  } catch (error) {
    console.log("Error: " + error.message);
    res.status(500).json({ message: "Internal Server error" });
  }
};

// export const getDocById = async (req, res) => {
//   try {
//     const { id } = req.params;

//     // Find document by ID
//     const document = await Document.findById(id);

//     if (!document) {
//       return res.status(404).json({ message: "Document not found" });
//     }

//     res.status(200).json(document);
//   } catch (error) {
//     console.error("Error fetching document details: ", error.message);
//     res.status(500).json({ message: "Internal Server error" });
//   }
// };

// export const uploadDocss = async (req, res) => {
//   try {
//     console.log("Request Body: ", req.body); // Debugging

//     // Extract the required fields from the frontend's `fileJson`
//     const { fileName, fileType, fileSize, pages } = req.body;

//     // Validate the required fields
//     if (!fileName || !fileType || !fileSize || !pages || pages.length === 0) {
//       return res.status(400).json({ message: "All fields are required." });
//     }

//     // Check for duplicate document by fileName or other unique criteria
//     const existingDocument = await Document.findOne({ title: fileName });
//     if (existingDocument) {
//       return res
//         .status(400)
//         .json({ message: "A document with the same name already exists." });
//     }

//     // Combine the content from all pages
//     const content = pages.map((page) => page.content).join(" ");

//     // Create and save the document in the database
//     const newDocument = new Document({
//       title: fileName,
//       fileType,
//       fileSize,
//       content, // Full content from all pages
//       pages, // Store individual page content if needed
//       uploadDate: new Date(), // Add the upload date
//     });

//     await newDocument.save();

//     // Respond with success
//     res.status(201).json({ message: "Document uploaded successfully." });
//   } catch (error) {
//     console.error("Error uploading document:", error.message);
//     res.status(500).json({ message: "Internal server error." });
//   }
// };
// export const sendDocs = async (req, res) => {
//   try {
//     console.log("Received Document Data:", req.body);

//     // Extract data from the request body
//     const { title, serialnum, content, summary, Class, adminid, uploadDate } = req.body;

//     // Validate required fields
//     if (!title || !serialnum || !content || !summary || !Class || !adminid || !uploadDate) {
//       return res.status(400).json({ message: "All fields are required." });
//     }

//     // Check for duplicate title or serial number
//     const existingTitle = await Document.findOne({ title });
//     const existingSerialNum = await Document.findOne({ serialnum });

//     if (existingTitle) {
//       return res.status(400).json({ message: "Document with the same title already exists." });
//     }
//     if (existingSerialNum) {
//       return res.status(400).json({ message: "Document with the same serial number already exists." });
//     }

//     // Create and save the document
//     const newDocument = new Document({
//       title,
//       serialnum,
//       content,
//       summary,
//       Class,
//       adminid,
//       uploadDate,
//     });

//     await newDocument.save();

//     console.log("Document saved successfully:", newDocument);

//     res.status(201).json({ message: "Document received and saved successfully!", data: newDocument });
//   } catch (error) {
//     console.error("Error processing document:", error.message);
//     res.status(500).json({ message: "Internal Server Error" });
//   }
// };




export const deleteDoc = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedDoc = await Document.findByIdAndDelete(id);

    if (!deletedDoc) {
      return res.status(404).json({ message: "Document not found" });
    }

    res.json({ message: "Document deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting document", error });
  }
};

export const editDetail2 = async (req, res) => {
  try {
    const { id, title, Class, summary, content, ClassificationReason } =
      req.body;

    if (!id) {
      return res.status(400).json({ message: "Document ID is required" });
    }

    // Find and update the document
    const updatedDoc = await Document.findByIdAndUpdate(
      id,
      { title, Class, summary, content, ClassificationReason },
      { new: true }
    );

    if (!updatedDoc) {
      return res.status(404).json({ message: "Document not found" });
    }

    res
      .status(200)
      .json({ message: "Document updated successfully", updatedDoc });
  } catch (error) {
    console.error("Error updating document:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
