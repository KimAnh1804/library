import Book from "../models/Book.js";

class BookController {
  async createBook(req, res) {
    try {
      const createBook = new Book({
        title: "Doraemon Tập 1",
        author: "Kim Ánh",
        category: "Truyện tranh",
        quantity: 10,
      });
      const bookCreated = await createBook.save();
      res.status(201).json(bookCreated);
    } catch (error) {
      res.status(500).json({ message: "Error creating book", error });
    }
  }

  async getAllBooks(req, res) {
    try {
      const getAllBooks = await Book.find();
      res.status(200).json(getAllBooks);
    } catch (error) {
      res.status(500).json({ message: "Error fetching books", error });
    }
  }

  async getBookById(req, res) {
    try {
      const { id } = req.params;
      const book = await Book.findById(id);
      if (!book) {
        return res.status(404).json({ message: "Book not found" });
      }
      res.status(200).json(book);
    } catch (error) {
      res.status(500).json({ message: "Error fetching book", error });
    }
  }

  async updateBook(req, res) {
    try {
      const { id } = req.params;
      const updatedBook = await Book.findByIdAndUpdate(id, req.body, {
        new: true,
      });
      if (!updatedBook) {
        return res.status(404).json({ message: "Book not found" });
      }
      res.status(200).json(updatedBook);
    } catch (error) {
      res.status(500).json({ message: "Error updating book", error });
    }
  }

  async deleteBook(req, res) {
    try {
      const { id } = req.params;
      const deletedBook = await Book.findByIdAndDelete(id);
      if (!deletedBook) {
        return res.status(404).json({ message: "Book not found" });
      }
      res.status(200).json({ message: "Book deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Error deleting book", error });
    }
  }
}

export default new BookController();
