const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (req.baseUrl.includes("categories")) {
      cb(null, "public/images/categories");
      return;
    }

    if (req.baseUrl.includes("products")) {
      cb(null, "public/images/products");
      return;
    }

    cb(new Error("Invalid upload route"), false);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const baseName = path.basename(file.originalname, ext).replace(/\s+/g, "-");
    cb(null, `${baseName}-${Date.now()}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp|gif/;
  const mimeTypeValid = allowedTypes.test(file.mimetype);
  const extNameValid = allowedTypes.test(path.extname(file.originalname).toLowerCase());

  if (mimeTypeValid && extNameValid) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed (jpg, jpeg, png, webp, gif)"), false);
  }
};

const upload = multer({ storage, fileFilter });

module.exports = upload;
