const UserModel = require('../model/user');
const { hashPassword } = require('../helper/hash');

// POST /register - create a new user
const UserRegister = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name) {
            return res.status(400).json({ error: 'name not provided' });
        }
        if (!email) {
            return res.status(400).json({ error: 'email not provided' });
        }
        if (!password || password.length < 6) {
            return res.status(400).json({ error: 'password is not given or is less than 6 characters' });
        }

        // check if email is unique
        const exist = await UserModel.findOne({ email });
        if (exist) {
            return res.status(409).json({ error: 'Email is already taken' });
        }

        const hashedPassword = await hashPassword(password);
        const user = new UserModel({ name, email, password: hashedPassword });
        await user.save();
        return res.status(201).json({ message: 'User registered successfully', user });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

// GET /register - list users
const getRegister = async (req, res) => {
    try {
        const users = await UserModel.find();
        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = { UserRegister, getRegister };