import bcrypt from "bcryptjs";
import { userModel } from "../models/user.model.js";
import { generateToken, verifyRefreshToken } from "../utils/auth.utils.js";
import { config } from "../config/config.js";

const cookieOptions = {
  httpOnly: true,
  secure: config.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000, // Match refresh token expiry
};

export const registerUser = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const existedUser = await userModel.findOne({ email });
    if (existedUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      username,
      email,
      password: hashedPassword,
    });

    const { accessToken, refreshToken } = await generateToken({
      userId: user._id,
      userRole: user.role,
    });

    user.refreshToken = refreshToken;
    await user.save();
    res.cookie("refreshToken", refreshToken, cookieOptions);

    res.status(200).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      accessToken,
    });
  } catch (error) {
    console.error("Error registering user:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    const user = await userModel
      .findOne({ email: email.trim().toLowerCase() })
      .select("+password");

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const { accessToken, refreshToken } = await generateToken({
      userId: user._id,
      userRole: user.role,
    });

    user.refreshToken = refreshToken;
    await user.save();
    res.cookie("refreshToken", refreshToken, cookieOptions);

    res.status(200).json({
      message: "User logged successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      accessToken,
    });
  } catch (error) {
    console.error("Error while logging user:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const refreshUser = async (req, res) => {
  console.log("Request reached here")
  const token = req.cookies?.refreshToken;

  if (!token) {
    return res.status(409).json({
      message: "Unable to find user",
    });
  }
  try {
    const data = await verifyRefreshToken({ token });
    //console.log(data);
    const user = await userModel.findById(data.id).select("+refreshToken");
    //console.log(user);
    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }
    if (user.refreshToken !== token) {
      user.refreshToken = null;
      await user.save();
      return res.status(401).json({
        message: "Unauthorized, Refresh Token mismatch",
      });
    }

    const { accessToken, refreshToken } = await generateToken({
      userId: user._id,
      userRole: user.role,
    });

    res.cookie("refreshToken", refreshToken, cookieOptions);
    user.refreshToken = refreshToken;
    await user.save();

    res.status(200).json({
      message: "Tokens refresh successfully",
      user: {
        name: user.name,
        email: user.email,
        username:user.username,
        role: user.role
      },
      accessToken,
    });
  } catch (error) {
    res.status(401).json({
      message: "Unauthorized or expires token",
    });
  }
};

export const logoutUser = async (req, res) => {
  const token = req.cookies?.refreshToken;

  try {
    if (token) {
      const data = await verifyRefreshToken({ token });
      //console.log(data)
      const user = await userModel
        .findById(data.id)
        .select("+refreshToken");

      if (user && user.refreshToken === token) {
        user.refreshToken = null;
        await user.save();
      }
    }

    res.clearCookie("refreshToken", cookieOptions);

    return res.status(200).json({
      message: "Logged out successfully",
    });

  } catch (error) {
    res.clearCookie("refreshToken", cookieOptions);

    return res.status(200).json({
      message: "Logged out successfully",
    });
  }
};
