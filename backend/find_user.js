import mongoose from 'mongoose';
import 'dotenv/config';

const userSchema = new mongoose.Schema({
    email: String,
    name: String
}, { strict: false });

const userModel = mongoose.models.user || mongoose.model("user", userSchema);

async function checkUser(email) {
    await mongoose.connect(process.env.MONGO_URI);
    const user = await userModel.findOne({ email });
    if (user) {
        console.log("Found user:", user);
    } else {
        console.log("User NOT found:", email);
    }
    process.exit();
}

checkUser("alan@gmail.com");
