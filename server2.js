import express from "express";
import { attemptsCount, keyCheck } from "./middlewares/index.js";

const app = express();

// Middleware
app.use(express.json());



app.get('/sensitive-info', keyCheck, (req, res) => {
	res.json({message: "In Scotland men wear kilts."})
})


app.get('/login', attemptsCount, (req, res) => {
	
	res.json({message:`LOGIN. Attempt: ${req.attempts}`})
})

const PORT = 5555;
app.listen(PORT, () => {
  console.log(`Girgittonimiz ${PORT}-portida xizmatingizga muntazir`);
});
