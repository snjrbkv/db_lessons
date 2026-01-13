import { Pool } from "pg";

//Connection to PG Database
const pool = new Pool({
	host: process.env.MY_HOST,
	port: process.env.MY_PORT,
	user: process.env.USER,
	password: process.env.PASSWORD,
	database: process.env.DB,
});

pool
	.connect()
	.then(() => {
		console.log("Ma'lumotlar omboriga ulandik");
	})
	.catch((err) => {
		console.log("Ma'lumotlar omboriga ulanishda muammo yuz berdi");
		console.log(err);
	});

export default pool;