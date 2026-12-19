import { userModel } from "../models/user.model.js";

export const getAllUsers = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(2, Math.max(1, parseInt(req.query.limit) || 2));
    const skip = (page - 1) * limit;
    const total = await userModel.countDocuments();
    const users = await userModel
      .find()
      .skip(skip)
      .limit(limit)
      .select("-password -refreshToken");
    res.status(200).json({
      users,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const deleteUsers = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await userModel.findById(id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (user.role === "admin") {
      return res.status(403).json({
        message: "Cannot delete admin users",
      });
    }

    await userModel.findByIdAndDelete(id);

    return res.status(200).json({
      message: "User deleted successfully",
    });

  } catch (error) {
    console.error("Error deleting user:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
};

export const getProfile = async (req, res) => {
  //const id = req.params;
  //console.log(id);
  try {
    //console.log(req.user.id)
    const user = await userModel.findById(req.user.id).select("-password -refreshToken");
    //console.log(user)
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    console.error("Error fetching profile:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
