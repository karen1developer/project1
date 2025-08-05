import express from "express";
import { Settings } from "../../client/src/components";

const router = express.Router();

router.post("/Settings", Settings);

export default router;
