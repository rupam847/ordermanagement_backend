const User = require('../models/User');
const { generateToken } = require('../utils/authUtils');

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
register = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, error: 'User already exists' });
        }
        const role = 'user';
        const user = await User.create({ name, email, password, role });
        res.status(201).json({ success: true, data: user, token: generateToken(user._id, role) });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return res.status(400).json({ success: false, error: 'Invalid credentials' });
        }
        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(400).json({ success: false, error: 'Invalid credentials' });
        }
        res.status(200).json({ success: true, data: user, token: generateToken(user._id, user.role) });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
}

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        res.status(200).json({ success: true, data: user });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

module.exports = { register, login, getMe };