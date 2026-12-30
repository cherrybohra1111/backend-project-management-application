import multer from "multer";
import { allowedMimeTypes, maxAttachments } from "../utils/constants.js"
import { ApiError } from "../utils/api-error.js";
import { randomUUID } from "node:crypto";

const extensions = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "application/pdf": ".pdf",
};

const storage = multer.diskStorage({
    destination: function(req, file, cb){
        cb(null, `./public/images`);
    },
    filename: function (req, file, cb) {
        cb(null, `${randomUUID()}${extensions[file.mimetype]}`);
    },
});

const fileFilter = (req, file, cb) => {
    if (allowedMimeTypes.includes(file.mimetype)){
        cb(null, true);
    }
    else {
        cb(new ApiError(415, "Unsupported file type"));
    }
}
export const upload = multer ({
    storage,
    fileFilter : fileFilter,
    limits: {
        fileSize: 1*1024*1024,
        files : maxAttachments 
    },
});

