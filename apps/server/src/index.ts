import "reflect-metadata";
import { auth } from "@my-app/auth";
import { toNodeHandler } from "better-auth/node";
import { env } from "@my-app/env/server";
import { NestFactory } from "@nestjs/core";
import express from "express";

import { AppModule } from "./app.module";

async function bootstrap() {
    const app = await NestFactory.create(AppModule, { bodyParser: false });

    app.enableCors({
        origin: env.CORS_ORIGIN,
        methods: ["GET", "POST", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
        credentials: true,
    });

    const expressApp = app.getHttpAdapter().getInstance();
    expressApp.all("/api/auth/*splat", toNodeHandler(auth));

    expressApp.use(express.json());
    expressApp.use(express.urlencoded({ extended: true }));

    await app.listen(3000);
    console.log("Server is running on http://localhost:3000");
}

bootstrap();
