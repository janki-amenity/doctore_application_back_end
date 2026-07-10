const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const createToken = (userId) => {
    return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// register user controller
const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please provide all the required details"
            })
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
            token: createToken(user._id),
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }


};

// login user controller
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required",
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password);

        if (!isPasswordMatch) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        res.status(201).json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
            token: createToken(user._id),
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
};

// log out user controller
const logoutUser = async (req, res) => {
    try {
        res.status(200).json({
            message: "Logout successful",
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
};

// change password controller
const changePassword = async (req, res) => {
    try {
        const { oldPassword, newPassword, confirmNewPassword } = req.body;

        console.log("oldPassword, newPassword, confirmNewPassword", oldPassword, newPassword, confirmNewPassword);

        if (!oldPassword || !newPassword || !confirmNewPassword) {
            return res.status(400).json({
                message: "Old password and new password are required",
            });
        }

        if (newPassword !== confirmNewPassword) {
            return res.status(400).json({
                message: "New password and confirm new password do not match",
            });
        }
        console.log("hello before user", req.body);
        const user = await User.findById(req.user._id);
        console.log("user", user);

        const isMatch = await bcrypt.compare(oldPassword, user.password);

        if (!user) {
            return res.status(401).json({
                message: "User not found",
            });
        }

        if (!isMatch) {
            return res.status(400).json({
                message: "Old password is incorrect",
            });
        }

        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();

        res.status(200).json({
            message: "Password changed successfully",
        });



    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
}

// delete my account controller
const deleteMyAccount = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user || user.isDeleted) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        user.isDeleted = true;
        user.deletedAt = new Date();
        await user.save();

        res.status(200).json({
            message: "Account deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
}

// get user controller
const getAllUser = async (req, res) => {
    try {
        const users = await User.find({ isDeleted: false }).select("-password");

        res.status(200).json({
            message: "Users fetched successfully",
            count: users.length,
            users,
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
}

module.exports = {
    registerUser,
    loginUser, logoutUser, changePassword, deleteMyAccount, getAllUser
};