import { Router } from "express";
import {
    registerUser, loginUser, logoutUser, refreshAccessToken, getCurrentUser,
    updateUserDetail
} from "../controllers/user.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();
router.route("/register").post(
    upload.single("avatar"), // handles only one file with field name "avatar"
    registerUser
);
router.route("/login").post(loginUser);

//secured routes
router.route("/logout").post(verifyJWT, logoutUser);
router.route("/refresh-token").post(refreshAccessToken);
router.route("/current-user").get(verifyJWT, getCurrentUser);
router.route("/update-user").post(verifyJWT, updateUserDetail);


export default router;