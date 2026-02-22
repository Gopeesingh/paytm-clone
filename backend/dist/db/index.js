import mongoose from 'mongoose';
const Schema = mongoose.Schema;
const ObjectId = mongoose.Types.ObjectId;
const userSchema = new Schema({
    email: { type: String, unique: true },
    firstName: String,
    lastName: String,
    password: String
});
const userModel = mongoose.model("user", userSchema);
export { userModel };
//# sourceMappingURL=index.js.map