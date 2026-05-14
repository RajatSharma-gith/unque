import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const registerUser = async (req, res) => {
    const { username, password, role } = req.body;
    if (!username || !password || !role) {
        return res.status(500).json({ message: "please provide the credentials" });
    }
    if (await User.findOne({ username })) {
        return res.status(500).json({ message: "user already exists" });
    }
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            username,
            password: hashedPassword,
            role
        });
        await newUser.save();
        res.status(201).json({ message: "user created successfully" });
    } catch (error) {
        res.status(500).json({ message: "error creating user" });
    }
}

export const loginUser = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });

        if (!user) {
            return res.status(404).json({ message: "you are not registered please register first" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(500).json({ message: "invalid username or pass" });
        }

        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1d'
            }
        );
        res.json({ message: "user login successfull", token, user });
    } catch (error) {
        res.status(500).json({ message: `error logging  ${error.message}` });
    }
}