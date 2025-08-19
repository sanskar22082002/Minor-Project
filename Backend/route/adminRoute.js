import express from "express";
import { signup, login, uploadDocs, getDocs, changePass, editDetail, getDocById1, deleteDoc,editDetail2} from "../controller/adminController.js";
// import { adminDocumentss } from "../adminDocumentss.js";
// import cors from 'cors';
// import multer from "multer";

const router = express.Router();
// const app=express();
 


// app.use(express.json());
// app.use(cors());

router.post("/adminSignup", signup);
router.post("/adminLogin", login);
router.post("/adminDocuments", uploadDocs);
router.post("/adminDocumentsUploaded", getDocs);
// router.get("/adminDocumentsUploadeds/:id", getDocById);  // get request in 

router.post("/getDocById", getDocById1);
router.post("/adminChangePassword" , changePass);
router.post("/adminEditDetails", editDetail);
// New API to delete a document
router.delete("/adminDeleteDocument/:id", deleteDoc);

// Route to edit document details
router.post("/adminEditDetails2", editDetail2);
// router.post("/adminDocumentss/files",adminDocumentss.array("pdf",4),(req,res)=>{
//     console.log(req.files)
//     return res.send({data:req.files})
// });

export default router;

 