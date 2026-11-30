process.env.HOST = "0.0.0.0";
process.env.PORT = process.env.PORT || "3000";
await import("./output/server/index.mjs");
