import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  filename: (req, file, callback) => {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9);
    callback(
      null,
      uniqueName + path.extname(file.originalname)
    );
  }
});

const fileFilter = (req, file, callback) => {
  if (
    file.mimetype.startsWith("image/")
  ) {
    callback(null, true);
  } else {
    callback(new Error("Only image files are allowed"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  }
});

export default upload;
