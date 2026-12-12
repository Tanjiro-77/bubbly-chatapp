import jwt from "jsonwebtoken";
import { UserProps } from "../types";

export const JWT_EXPIRES_IN = "30d";

export const generateToken = (user: UserProps | any) => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error("JWT_SECRET environment variable is missing");
    }

    const userId = user.id || user._id?.toString();
    const tokenVersion = typeof user.tokenVersion === "number" ? user.tokenVersion : 0;
    const payload = {
        tokenVersion,
        user: {
            id: userId,
            name: user.name,
            email: user.email,
            avatar: user.avatar || "",
            phoneNumber: user.phoneNumber || "",
            customStatus: user.customStatus || undefined,
            theme: user.theme || undefined,
            isModerator: Boolean(user.isModerator),
            tokenVersion,
        },
    };

    return jwt.sign(payload, secret, {
        algorithm: "HS256",
        expiresIn: JWT_EXPIRES_IN,
    });
};
