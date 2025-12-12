import multer from "multer";
import path from "path";
import fs from "fs";
import { clientModel } from "../schemas/index.js";

// export const deleteFileFromFolder = (path) => {
//   return new Promise((resolve, reject) => {
//     if (fs.existsSync(path)) {
//       fs.unlink(path, (err) => {
//         if (err) {
//           reject({ status: 500, message: "Failed to delete file" });
//         } else {
//           resolve({ status: 200, message: "File deleted successfully" });
//         }
//       });
//     } else {
//       reject({ status: 404, message: "File not found" });
//     }
//   });
// };

export const deleteFileFromFolder = (filePath) => {
  if (fs.existsSync(filePath)) {
    fs.unlink(filePath, (err) => {
      if (err) {
        console.error("Error deleting file:", err);
      } else {
        console.log("File deleted successfully");
      }
    });
  } else {
    console.log("File does not exist");
  }
};

export const uploadCompanyLogo = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      let destinationPath = path.join("uploads");
      if (!fs.existsSync(destinationPath)) {
        fs.mkdirSync(destinationPath, { recursive: true }, (err) => {
          console.log(err);
        });
      }
      cb(null, destinationPath);
    },
    filename: (req, file, cb) => {
      let newFileName = Date.now() + "_" + file.originalname;
      cb(null, newFileName);
    },
  }),
}).single("logo");

export const lead_document = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      const formData = JSON.parse(req.body.formData);
      let destinationPath = path.join("uploads", formData.name);
      if (!fs.existsSync(destinationPath)) {
        fs.mkdirSync(destinationPath, { recursive: true }, (err) => {
          console.log(err);
        });
      }
      cb(null, destinationPath);
    },
    filename: (req, file, cb) => {
      let newFileName = Date.now() + "_" + file.originalname;
      cb(null, newFileName);
    },
  }),
}).array("lead_documents");

//Stored The Photogallery Uploads
export const upload_gallery_image = multer({
  storage: multer.diskStorage({
    destination: async (req, file, cb) => {
      const clientId = JSON.parse(req.body.clientId);
      const client = await clientModel.findById({ _id: clientId });
      let destinationPath = path.join("uploads", client.name);
      if (!fs.existsSync(destinationPath)) {
        fs.mkdirSync(destinationPath, { recursive: true }, (err) => {
          console.log(err);
        });
      }
      cb(null, destinationPath);
    },
    filename: (req, file, cb) => {
      let newFileName = Date.now() + "_" + file.originalname;
      cb(null, newFileName);
    },
  }),
}).array("document");

export const uploadNewQuotationFile = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      let destinationPath = path.join("uploads");
      if (!fs.existsSync(destinationPath)) {
        fs.mkdirSync(destinationPath, { recursive: true }, (err) => {
          console.log(err);
        });
      }
      cb(null, destinationPath);
    },
    filename: (req, file, cb) => {
      let newFileName = Date.now() + "_" + file.originalname;
      cb(null, newFileName);
    },
  }),
}).array("file");


// export const uploadNewQuotationFile = multer({
//   storage: multer.diskStorage({
//     destination: (req, file, cb) => {
//       let destinationPath = path.join("uploads");
//       if (!fs.existsSync(destinationPath)) {
//         fs.mkdirSync(destinationPath, { recursive: true });
//       }
//       cb(null, destinationPath);
//     },
//     filename: (req, file, cb) => {
//       let newFileName = Date.now() + "_" + file.originalname;
//       cb(null, newFileName);
//     },
//   }),
// }).array("selectedFile");
