import pool from '../connection.js';
import express from 'express';
import { createNewUser, deleteUser, getAllUsers, getOneUser, login, updateUser,  } from '../controllers/userController.js';
const userRouter = express.Router();


userRouter.get("/", getAllUsers);

// Get one user
userRouter.get("/:id", getOneUser);

// Create new user
userRouter.post("/", createNewUser);

// Update user
userRouter.put("/:id", updateUser);

// Delete user
userRouter.delete("/:id", deleteUser);

// Login user
userRouter.post("/login", login)


export default userRouter;


