import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'username is required.']
  },
  email: {
    type: String,
    required: [true, 'Email is required']
  },
  password: {
    type: String,
    required: [true, 'Password is required.']
  },
  isDeleted: {
    type: Boolean,
    default: false
  }
})

export const UserModel = mongoose.model('User', userSchema)
