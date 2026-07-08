import "dotenv/config";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  secure: true,
});

console.log("Cloudinary URL loaded:", !!process.env.CLOUDINARY_URL);

export default cloudinary;
