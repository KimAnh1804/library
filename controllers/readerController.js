import Reader from "../models/Reader.js";

class ReaderController {
  async createReader(req, res) {
    try {
      const createReader = new Reader({
        name: "Nguyen Van A",
        email: "nguyenvana@example.com",
        phone: "0123456789",
        address: "Da Nang",
      });
      const readerCreated = await createReader.save();
      res.status(201).json(readerCreated);
    } catch (error) {
      res.status(500).json({ message: "Error creating reader", error });
    }
  }

  async getAllReaders(req, res) {
    try {
      const getAllReaders = await Reader.find();
      res.status(200).json(getAllReaders);
    } catch (error) {
      res.status(500).json({ message: "Error fetching readers", error });
    }
  }

  async getReaderById(req, res) {
    try {
      const { id } = req.params;
      const reader = await Reader.findById(id);
      if (!reader) {
        return res.status(404).json({ message: "Reader not found" });
      }
      res.status(200).json(reader);
    } catch (error) {
      res.status(500).json({ message: "Error fetching reader", error });
    }
  }

  async updateReader(req, res) {
    try {
      const { id } = req.params;
      const updatedReader = await Reader.findByIdAndUpdate(id, req.body, {
        new: true,
      });
      if (!updatedReader) {
        return res.status(404).json({ message: "Reader not found" });
      }
      res.status(200).json(updatedReader);
    } catch (error) {
      res.status(500).json({ message: "Error updating reader", error });
    }
  }

  async deleteReader(req, res) {
    try {
      const { id } = req.params;
      const deletedReader = await Reader.findByIdAndDelete(id);
      if (!deletedReader) {
        return res.status(404).json({ message: "Reader not found" });
      }
      res.status(200).json({ message: "Reader deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Error deleting reader", error });
    }
  }
}

export default new ReaderController();
