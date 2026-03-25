import mongoose from 'mongoose';

const Schema = mongoose.Schema;
const ObjectId = mongoose.Types.ObjectId;

const userSchema = new Schema({
    email: { type: String, unique: true },
    firstName: String,
    lastName: String,
    password: { type: String, required: true, minLength: 6}
});

const accountSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId, // Referance to user model
        ref: 'User',
        required: true
    },
    balance: {
        type: Number,
        required: true
    }
});

const Account = mongoose.model("Account", accountSchema)
const userModel = mongoose.model("user", userSchema);

export { userModel, Account };
