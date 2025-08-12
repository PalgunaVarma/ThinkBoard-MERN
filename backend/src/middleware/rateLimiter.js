import ratelimit from "../config/upstash.js"

const rateLimter = async (req, res, next) => {
    try {
        const { success } = await ratelimit.limit("my-rate-limit");

        if (!success) {
            return res.status(429).json({message:"Too many requests"})
        }
        next();

    } catch (error) {
        console.log("Error in rateLimter middleware", error);
        next(error);
    }
} 

export default rateLimter;