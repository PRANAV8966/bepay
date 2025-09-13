import Order from '../models/order-model.js';
import CrudRepository from '../repository/crud-repository.js';

class OrderService {
    constructor() {
        this.orderRepository = new CrudRepository(Order);
    }

    async createOrder(data) {
        try {
            const order = await this.orderRepository.create(data);
            return order;
        } catch (error) {
            console.log('something went wrong in the order service (createOrder)', error);
            throw error;
        }
    }

    async getOrderById(id) {
        try {
            const order = await this.orderRepository.get(id);
            return order;
        } catch (error) {
            console.log('something went wrong in the order service (getOrderById)', error);
            throw error;
        }
    }

    async getAllOrders() {
        try {
            const orders = await this.orderRepository.getAll();
            return orders;
        } catch (error) {
            console.log('something went wrong in the order service (getAllOrders)', error);
            throw error;
        }
    }

    async updateOrder(id, data) {
        try {
            const order = await this.orderRepository.update(id, data);
            return order;
        } catch (error) {
            console.log('something went wrong in the order service (updateOrder)', error);
            throw error;
        }
    }

    async deleteOrder(id) {
        try {
            const result = await this.orderRepository.destroy(id);
            return result;
        } catch (error) {
            console.log('something went wrong in the order service (deleteOrder)', error);
            throw error;
        }
    }

    async getOrdersWithUserDetails () {
    try {
        const orders = await Order.aggregate([
            {
                $lookup: {
                    from: 'users',
                    localField: 'userId',
                    foreignField: '_id',
                    as: 'userDetails'
                }
            }
        ]);
        return res.status(200).json({ success: true, data: orders });
    } catch (error) {
        console.log('something went wrong in the order controller (getOrdersWithUserDetails)', error);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
}
}

export default new OrderService();