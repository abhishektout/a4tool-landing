import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverActions: {
    allowedOrigins: [
      'localhost:3000', 
      '*.ngrok-free.dev', 
      '*.ngrok.app', 
      '*.ngrok.io'
    ],
  },
};

export default nextConfig;
