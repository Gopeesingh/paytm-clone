1: npm init -y
2: npm i typescript
3: npm i express

4: npm i bcrypt jsonwebtoken zod
5: npm i mongoose
6: then create folder
7: routes, middleware
8: db.js

9: now in db.js create schema for db


const mongoose = require('mongoose')

const Schema = mongoose.Schema
const ObjectId = mongoose.Types.ObjectId;

const userSchema = new Schema({
    email: { type:String, unique: true},
    firstName: String,
    lastName: String,
    password: String
});

const userModel = mongoose.model("user", userSchema);

module.exports({
    userModel
})

npm install dotenv
npm i cors
npm i json