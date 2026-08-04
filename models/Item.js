import mongoose from 'mongoose'

const ItemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Work', 'Personal', 'Shopping'],
    default: 'Work'
  },
  isActive: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

export default mongoose.models.Item ||
  mongoose.model('Item', ItemSchema)