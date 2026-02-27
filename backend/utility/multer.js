import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Ensure uploads folder exists
if (!fs.existsSync("uploads")) {
    fs.mkdirSync("uploads");
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        const uniqueSuffix =
            Date.now() + "-" + Math.round(Math.random() * 1E9);

        cb(
            null,
            file.fieldname +
            "-" +
            uniqueSuffix +
            path.extname(file.originalname)
        );
    }
});

const upload = multer({ storage });

export default upload;