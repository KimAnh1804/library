import mongoose from "mongoose";

const readerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  phone: {
    type: String,
    trim: true,
  },
  address: {
    type: String,
    trim: true,
  },
});

export default mongoose.model("Reader", readerSchema);
