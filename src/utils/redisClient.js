import { createClient } from "redis";

const client = createClient({
  url: `redis://${process.env.REDIS_HOST}:6379`
});

client.on("connect", () => {
    console.log("✅ Connected to Redis");
})

client.on("error", (error) => {
    console.error("Redis error", error);
})

export const connectRedis = async () => {
    await client.connect();
};

export default client;