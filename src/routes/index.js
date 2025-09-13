import express from "express";
import OrderController from "../controllers/order.controller.js";

const router = express.Router();

router.post("/", (req, res) => OrderController.createOrder(req, res));
router.get("/", (req, res) => OrderController.getAllOrders(req, res));
router.get("/:id", (req, res) => OrderController.getOrderById(req, res));
router.put("/:id", (req, res) => OrderController.updateOrder(req, res));
router.delete("/:id", (req, res) => OrderController.deleteOrder(req, res));
router.get("/with-users/all", (req, res) =>
  OrderController.getOrdersWithUserDetails(req, res)
);

router.post("/register", UserController.createUser);   
router.post("/login", UserController.loginUser);     
router.get("/:id", UserController.getUserById);        
router.get("/", UserController.getAllUsers);           
router.delete("/:id", UserController.deleteUser);

export default router;
