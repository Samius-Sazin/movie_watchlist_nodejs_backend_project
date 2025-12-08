import bcrypt from 'bcryptjs';
import { prisma } from "../config/db.js";
import { generateToken } from "../utils/generateToken.js";

const register = async (req, res) => {
    const { name, email, password } = req.body;

    // check whether user already exists in DB
    const userExists = await prisma.user.findUnique({
        where: { email: email },
    });

    if (userExists) {
        return res.status(400).json({ message: "User already exists!" });
    }

    // hash the user password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // create user
    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
        }
    });

    // Generate JWT token
    const token = generateToken(user.id, res);

    res.status(201).json({
        status: 'success',
        data: {
            user: {
                id: user.id,
                name: name,
                email: email,
            },
            token,
        }
    });
}

const login = async (req, res) => {
    const { email, password } = req.body;

    // check if email exists in DB
    const user = await prisma.user.findUnique({
        where: {
            email: email,
        },
    });

    if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
    }

    // compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid email or password" });
    }

    // Generate JWT token
    const token = generateToken(user.id, res);

    return res.status(201).json({
        status: 'success',
        data: {
            user: {
                id: user.id,
                email: email,
            },
            token,
        }
    });
}

const logout = (req, res) => {
    res.cookie('jwt', "", {
        expires: new Date(0),
        httpOnly: true,
    });

    res.status(200).json({
        status: 'success',
        message: 'Logged out successfully',
    })
}

export {
    register,
    login,
    logout,
}