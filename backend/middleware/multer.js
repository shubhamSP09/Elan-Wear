import multer from "multer";

// Store files in memory only
const storage = multer.memoryStorage();
const upload = multer({ storage });

export default upload;
