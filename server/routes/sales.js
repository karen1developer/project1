import express from "express";
import { Sales } from "../../client/src/components";

const router = express.Router();

router.post("/Sales", Sales);

export default router;
