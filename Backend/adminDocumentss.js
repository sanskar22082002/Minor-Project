// import multer from "multer";

// const storage = multer.diskStorage({
//     //file destination
//     destination:(req,file,cb)=>{
//         cb(null, "./adminDocumentsss/public");
//     },
//     // file name 
//     filename:(req,file,cb)=>{
//       //original file name
//       //file.originalname;

//       const newname=Date.now()+"-"+Math.round(Math.random()*1E9);
//       cb(null,newname+"-"+file.originalname)
//     }
// });

// export const adminDocumentss= multer({
//     storage:storage
// });