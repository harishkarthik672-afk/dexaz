import React from "react";

export default function Home() {
  return (
    <main style={{
      padding: 40,
      fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial"
    }}>
      <h1 style={{ fontSize: 36, marginBottom: 8 }}>Dexaz</h1>
      <p style={{ fontSize: 16, color: "#374151" }}>
        Minimal page added so Next.js can build. Replace this with your real pages or app directory.
      </p>
      <hr style={{ margin: "20px 0" }} />
      <small style={{ color: "#6b7280" }}>
        Note: If your app requires server features (API routes, mongoose, sockets), deploy to a Node-capable platform (Vercel, Render, Railway).
      </small>
    </main>
  );
}