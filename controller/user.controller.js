import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    console.log(name, email, password);

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all the fields",
      });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    console.log(hashPassword);

    const token = await jwt.sign({ email, password }, "ajhasjghasdjagsidgh");

    res.status(200).json({
      success: true,
      message: "User created successfully",
      acces_token: token,
    });
  } catch (error) {
    console.log(error);
  }
};
