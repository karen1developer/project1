import express from "express";
import { mails_contact } from "../controllers/mails.js";

const router = express.Router();

router.post("/contact", mails_contact);

export default router;
