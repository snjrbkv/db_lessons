import pool from '../connection.js';
import express from 'express';
import { auth } from '../middlewares/authMiddleware.js';
const categoryRouter = express.Router();

categoryRouter.use(auth);

// Get all categories
categoryRouter.get("/", async (req, res) => {
  try {
    const result = await pool.query("select * from categories");
    res.status(200).json(result.rows);
  } catch (error) {
    console.log(error);
  }
});

// Get one category
categoryRouter.get("/categories/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `select * from categories where id = ${id}`
    );
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.log(error);
  }
});

// Create new categories
categoryRouter.post("/categories", async (req, res) => {
  try {
    const { name, image } = req.body;
    const result = await pool.query(
      `insert into categories (name, image)
      values ($1, $2) returning *`,
      [name, image]
    );
    res
      .status(201)
      .json({ message: "Created Successfully", obj: result.rows[0] });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Update category
categoryRouter.put("/categories/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, image } = req.body;
    if (!name || !image) {
      res.status(400).json({ message: "All the fields must be provided" });
    }
    const result = await pool.query(
      `
        update categories set
        name = $1,
        image = $2
        where id = $3 returning *
        `,
      [name, image, id]
    );
    res
      .status(201)
      .json({ message: "Updated Successfully", obj: result.rows[0] });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Delete category
categoryRouter.delete("/categories/:id", async (req, res) => {
  try {
    const { id } = req.params.id;
    const result = await pool.query(
      `DELETE FROM categories WHERE id = $1 RETURNING *`,
      [id]
    );
    res.status(200).json({
      message: "Deleted successfully",
      deleted: result.rows[0],
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
});



export default categoryRouter;