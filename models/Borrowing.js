import mongoose from "mongoose";

const borrowingSchema = new mongoose.Schema({
  reader: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Reader",
    required: true,
  },
  book: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book",
    required: true,
  },
  borrow_date: {
    type: Date,
    default: Date.now,
  },
  return_date: {
    type: Date,
    default: null,
  },
  status: {
    type: String,
    enum: ["borrowed", "returned"],
    default: "borrowed",
  },
});

export default mongoose.model("Borrowing", borrowingSchema);
