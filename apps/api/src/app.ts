import Fastify from "fastify";
import cors from "@fastify/cors";
import { Server } from "socket.io";

export async function createApp() {
	const app = Fastify({
		logger: true
	});

	await app.register(cors, {
		origin: "http://localhost:5173",
		credentials: true
	});

	const io = new Server(app.server, {
		cors: {
			origin: "http://localhost:5173",
			credentials: true
		}
	});

	io.on("connection", (socket) => {
		app.log.info(`Socket connected: ${socket.id}`);
	});

	app.get("/api/health", async () => ({
		status: "ok",
		service: "telegraph-api"
	}));

	return { app, io };
}
