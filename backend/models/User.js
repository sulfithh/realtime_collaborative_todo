
const mongoose =require('mongoose')
const userSchema=new mongoose.Schema({
    name: {type: String},
    email: {type:String, unique:true,required:true},
    passwordHash: {type:String,required:true},
},{timestamps:true})
// The part { timestamps: true } is a schema option in Mongoose.
// What it does:
// When you set timestamps: true, Mongoose automatically adds two fields to your schema:
// createdAt → Date and time when the document was first created in MongoDB.
// updatedAt → Date and time when the document was last updated.
//
// {
//   "_id": "650d0e5a21c9b7a89e9a12f4",
//   "name": "John Doe",
//   "email": "john@example.com",
//   "passwordHash": "hashedpassword",
//   "createdAt": "2025-09-19T07:12:34.567Z",
//   "updatedAt": "2025-09-19T07:12:34.567Z",
//   "__v": 0
// }
// When you create a new user → both createdAt and updatedAt are set.
// When you update a user → only updatedAt automatically changes to the current time.

module.exports = mongoose.model('User', userSchema);