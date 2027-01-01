import { describe, it, expect } from "vitest";
import WebSocket from "ws";
import { createChatServer } from "./server.js";


describe("WebSocket server", () => {
  it("should accept a client with a valid username", async () => {
    const server = createChatServer(0);

    const address = server.address();

    if (!address || typeof address === "string") {
      throw new Error("Server address unavailable");
    }

    const port = address.port;

    const client = new WebSocket(
      `ws://localhost:${port}?username=Alice`
    );

    await new Promise<void>((resolve, reject) => {
      client.on("open", resolve);
      client.on("error", reject);
    });

    expect(client.readyState).toBe(WebSocket.OPEN);

    client.close();

    await new Promise<void>((resolve) => {
      server.close(() => resolve());
    });
  });

  it("rejects a client having an invalid username ",async ()=>{
const server=createChatServer(0);
const address= server.address();

if (!address || typeof address === "string") {
      throw new Error("Server address unavailable");
    }

     const port = address.port;
  const client = new WebSocket(
    `ws://localhost:${port}?username=`
  );
   let closeCode: number;

    await new Promise<void>((resolve) => {
    client.on("close", (code) => {
      closeCode = code;
      resolve();
    });
  });

   expect(closeCode!).toBe(1008);


    await new Promise<void>((resolve) => {
    server.close(() => resolve());
  });

  })
});