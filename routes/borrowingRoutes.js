import { Router } from "express";
import BorrowingController from "../controllers/borrowingControllers.js";

const router = Router();

router.post("/borrowings/borrow", BorrowingController.borrowingBook);
router.post("/borrowings/return", BorrowingController.returnBook);
router.get("/search", BorrowingController.searchBooks);
router.get("/borrowed-books", BorrowingController.getBorrowedList);

export default router;
