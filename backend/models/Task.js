const mongoose = require('mongoose');
const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  completed: { type: Boolean, default: false },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
// This is the important part (relationship between Task and User).
// owner field is of type ObjectId →
// In MongoDB, every document has a unique _id (an ObjectId).
// Here, we are saying: “The owner field should store the _id of a User”.
// ref: 'User' →
// Tells Mongoose that this ObjectId comes from the User model (the one you defined earlier).
// This creates a relationship between the Task and the User.
}, { timestamps: true });

module.exports = mongoose.model('Task', TaskSchema);
