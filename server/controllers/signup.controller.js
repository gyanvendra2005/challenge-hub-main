import bcrypt from "bcrypt";
import prisma from "../lib/prisma.js";
import jwt from "jsonwebtoken";


// SIGNUP CONTROLLER
export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log(name,email,password);
    

    const hashed = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashed,
      },
    });

    res.json({ message: "User created", user });
  } catch (err) {
    res.status(500).json({ error: "Signup failed" });
  }
};


// LOGIN CONTROLLER
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(email,password);
    

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(400).json({ error: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ error: "Invalid password" });
    }

    const token = jwt.sign(
      { userId: user.id },
      "secretkey", 
      { expiresIn: "7d" }
    );

    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ error: "Login failed" });
  }
};