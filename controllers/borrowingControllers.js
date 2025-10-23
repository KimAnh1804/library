import Borrowing from "../models/Borrowing.js";
import Book from "../models/Book.js";
import Reader from "../models/Reader.js";

class BorrowingController {
  // Mượn sách
  async borrowingBook(req, res) {
    try {
      const { readerId, bookId } = req.body;
      const book = await Book.findById(bookId);
      if (!book) {
        res.send("Không tìm thấy sách");
        return;
      }

      // Không cho mượn nếu quantity = 0
      if (book.quantity === 0) {
        res.send("Sách đã hết, không thể mượn");
        return;
      }

      // Trừ 1 trong quantity
      book.quantity -= 1;
      await book.save();

      const borrowing = new Borrowing({
        reader: readerId,
        book: bookId,
        borrowDate: new Date(),
        status: "borrowed",
      });
      await borrowing.save();
      res.send("Mượn sách thành công");
    } catch (error) {
      res.send("Lỗi khi mượn sách", error);
      console.error(error);
    }
  }

  // Trả sách
  async returnBook(req, res) {
    try {
      const { borrowingId } = req.body;
      const borrowing = await Borrowing.findById(borrowingId);
      if (!borrowing) {
        res.send("Không tìm thấy thông tin mượn sách");
        return;
      }
      if (borrowing.status === "returned") {
        res.send("Sách đã được trả trước đó");
        return;
      }
      const book = await Book.findById(borrowing.book);
      if (!book) {
        res.send("Không tìm thấy sách");
        return;
      }

      // Cộng 1 vào quantity, đổi status thành 'returned'
      book.quantity += 1;
      await book.save();
      borrowing.status = "returned";
      borrowing.returnDate = new Date();
      await borrowing.save();
      res.send("Trả sách thành công");
    } catch (error) {
      res.send("Lỗi khi trả sách");
    }
  }

  // Tìm kiếm sách theo tên, thể loại, tác giả
  async searchBooks(req, res) {
    try {
      const { title, category, author } = req.query;

      const query = {};
      if (title) {
        query.title = { $regex: title, $options: "i" };
      }
      if (category) {
        query.category = { $regex: category, $options: "i" };
      }
      if (author) {
        query.author = { $regex: author, $options: "i" };
      }

      const books = await Book.find(query);
      res.json(books);
    } catch (error) {
      res.send("Lỗi khi tìm kiếm sách", error);
      console.error(error);
    }
  }

  // Xem danh sách các lượt mượn còn đang "borrowed"
  async getBorrowedList(req, res) {
    try {
      const borrowedList = await Borrowing.find({ status: "borrowed" })
        .populate("book", "title author category")
        .populate("reader", "name phone");
      res.json(borrowedList);
    } catch (error) {
      res.send("Lỗi khi lấy danh sách mượn sách", error);
      console.error(error);
    }
  }
}

export default new BorrowingController();
