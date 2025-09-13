import OrderService from '../repository/order-repository.js';

export const createOrder = async (req, res) => {
    try {
        const order = await OrderService.createOrder(req.body);
        return res.status(201).json({ success: true, data: order });
    } catch (error) {
        console.log('something went wrong in the order controller (createOrder)', error);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};

export const getOrderById = async (req, res) => {
    try {
        const order = await OrderService.getOrderById(req.params.id);
        if (!order) {
            return res.status(404).json({ success: false, message: 'Order not found' });
        }
        return res.status(200).json({ success: true, data: order });
    } catch (error) {
        console.log('something went wrong in the order controller (getOrderById)', error);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};

export const getAllOrders = async (req, res) => {
    try {
        const orders = await OrderService.getAllOrders();
        return res.status(200).json({ success: true, data: orders });
    } catch (error) {
        console.log('something went wrong in the order controller (getAllOrders)', error);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};

export const updateOrder = async (req, res) => {
    try {
        const order = await OrderService.updateOrder(req.params.id, req.body);
        if (!order) {
            return res.status(404).json({ success: false, message: 'Order not found' });
        }
        return res.status(200).json({ success: true, data: order });
    } catch (error) {
        console.log('something went wrong in the order controller (updateOrder)', error);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};

export const deleteOrder = async (req, res) => {
    try {
        const result = await OrderService.deleteOrder(req.params.id);
        if (!result) {
            return res.status(404).json({ success: false, message: 'Order not found' });
        }
        return res.status(200).json({ success: true, message: 'Order deleted successfully' });
    } catch (error) {
        console.log('something went wrong in the order controller (deleteOrder)', error);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};


export const getOrdersWithUserDetails = async (req, res) => {
    try {
        const orders = await OrderService.getOrdersWithUserDetails();
        return res.status(200).json({ success: true, data: orders });
    } catch (error) {
        console.log('something went wrong in the order controller (getOrdersWithUserDetails)', error);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};