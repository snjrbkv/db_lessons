import pool from '../connection.js';

export const getAllProducts = async (req, res) => {
  try {
    const result = await pool.query("select * from products");
    res.status(200).json(result.rows);
  } catch (error) {
    console.log(error);
  }
}

export const getSingleProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`select * from products where id = ${id}`);
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.log(error);
  }
}

export const createNewProduct = async (req, res) => {
  try {
    const { title, price, description, image, categoryid } = req.body;
    const result = await pool.query(
      `insert into products (title, price, description, image, categoryid)
        values ($1, $2, $3, $4, $5) returning *`,
      [title, price, description, image, categoryid]
    );
    res
      .status(201)
      .json({ message: "Added successfully", obj: result.rows[0] });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, price, description, image, categoryid } = req.body;
    if (!title || !price || !description || !image || !categoryid) {
      res.status(400).json({ message: "All the fields must be provided" });
    }
    const result = await pool.query(
      `update products set
        title = $1,
        price = $2,
        description = $3,
        image = $4,
        categoryid = $5
        where id = $6 returning *`,
      [title, price, description, image, categoryid, id]
    );
    res
      .status(201)
      .json({ message: "Updated Successfully", obj: result.rows[0] });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
	}};


export const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await pool.query(
      `DELETE FROM products WHERE id = $1 RETURNING *`,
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
}