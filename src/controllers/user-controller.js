import User from '../models/user-model.js';

export const createUser = async (req, res) => {
    try {
        const user = await User.create(req.body);
        return res.status(201).json({ success: true, data: user });
    } catch (error) {
        console.log('something went wrong in the user controller (createUser)', error);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};

export const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).populate('orders');
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        return res.status(200).json({ success: true, data: user });
    } catch (error) {
        console.log('something went wrong in the user controller (getUserById)', error);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().populate('orders');
        return res.status(200).json({ success: true, data: users });
    } catch (error) {
        console.log('something went wrong in the user controller (getAllUsers)', error);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};

export const updateUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        return res.status(200).json({ success: true, data: user });
    } catch (error) {
        console.log('something went wrong in the user controller (updateUser)', error);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};

export const deleteUser = async (req, res) => {
    try {
        const result = await User.findByIdAndDelete(req.params.id);
        if (!result) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        return res.status(200).json({ success: true, message: 'User deleted successfully' });
    } catch (error) {
        console.log('something went wrong in the user controller (deleteUser)', error);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};