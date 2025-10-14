// api/index.ts
import { createServer } from "http"
import type { VercelRequest, VercelResponse } from "@vercel/node"
import { createApp } from ".." 

let cachedServer: ReturnType<typeof createServer> | null = null

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!cachedServer) {
    const app = await createApp()
    cachedServer = createServer(app)
  }

  return cachedServer.emit("request", req, res)
}
