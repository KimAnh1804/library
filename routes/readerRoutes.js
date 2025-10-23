import { Router } from "express";
import ReaderController from "../controllers/readerController.js";

const router = Router();

router.post("/readers", ReaderController.createReader);
router.get("/readers", ReaderController.getAllReaders);
router.get("/readers/:id", ReaderController.getReaderById);
router.put("/readers/:id", ReaderController.updateReader);
router.delete("/readers/:id", ReaderController.deleteReader);

export default router;
