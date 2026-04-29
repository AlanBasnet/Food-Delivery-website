import mongoose from 'mongoose';
import 'dotenv/config';

const userSchema = new mongoose.Schema({
    email: String,
    name: String
}, { strict: false });

const userModel = mongoose.models.user || mongoose.model("user", userSchema);

async function checkUsers() {
    await mongoose.connect(process.env.MONGO_URI);
    const users = await userModel.find({});
    console.log("Users in DB:");
    users.forEach(u => console.log(`- ${u.name} (${u.email})`));
    process.exit();
}

checkUsers();
