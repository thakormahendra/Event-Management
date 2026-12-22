import prisma from "@my-app/db";
import { env } from "@my-app/env/server";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { organization } from "better-auth/plugins";

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),

    trustedOrigins: [env.CORS_ORIGIN],

    user: {
        additionalFields: {
            role: {
                type: "string",
                required: false,
                defaultValue: "USER",
                input: false,
                returned: true,
            },
        },
    },

    emailAndPassword: {
        enabled: true,
    },
    advanced: {
        defaultCookieAttributes: {
            sameSite: "none",
            secure: true,
            httpOnly: true,
        },
    },
    plugins: [
        organization({
            allowUserToCreateOrganization: async (user) => {
                return user.role === "SUPER_ADMIN";
            },
        }),
    ],
});
