import express from "express";
import { Prod } from "../../client/src/components";

const router = express.Router();

router.post("/Products", Prod);

export default router;
