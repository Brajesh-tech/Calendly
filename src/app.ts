import express from 'express';
import userRouter from './routers/users.router.js';
const app = express();

app.get('/', (_req, res) => {
	res.json({ message: "Calendly API chal raha hai" });
});

app.get('/health' , (_req , res) => {
	res.json({
		status: "ok!",
		time : new Date().toISOString()

	})
})
app.use('/api/users' , userRouter);
export default app;