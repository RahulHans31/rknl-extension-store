"use client";

import { useEffect, useState } from "react";

type Extension = {
  id: string;
  name: string;
  description: string;
  icon: string;
  version: string;
  download_url: string;
};

export default function Home() {
  const [extensions, setExtensions] = useState<Extension[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/extensions")
      .then(res => {
        if (!res.ok) throw new Error("Failed to load extensions");
        return res.json();
      })
      .then(data => {
        // 🔒 BULLETPROOF RESPONSE HANDLING
        if (Array.isArray(data)) {
          setExtensions(data);
        } else if (Array.isArray(data.extensions)) {
          setExtensions(data.extensions);
        } else {
          console.warn("Unexpected API response shape:", data);
          setExtensions([]);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Failed to load extension store");
        setLoading(false);
      });
  }, []);

  return (
    <main
      style={{
        padding: 24,
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont"
      }}
    >
      <h1 style={{ marginBottom: 4 }}>RKNL Extension Store</h1>
      <p style={{ color: "#555", marginBottom: 24 }}>
        Install trusted extensions for Kiwi Browser
      </p>

      {loading && <p>Loading extensions…</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && extensions.length === 0 && (
        <p>No extensions available.</p>
      )}

      {extensions.map(ext => (
        <div
          key={ext.id}
          style={{
            display: "flex",
            gap: 16,
            border: "1px solid #ddd",
            borderRadius: 8,
            padding: 16,
            marginBottom: 16,
            alignItems: "flex-start"
          }}
        >
          <img
            src={ext.icon}
            alt={ext.name}
            width={64}
            height={64}
            style={{ borderRadius: 8 }}
          />

          <div style={{ flex: 1 }}>
            <h3 style={{ margin: "0 0 4px 0" }}>{ext.name}</h3>
            <p style={{ margin: "0 0 6px 0", color: "#555" }}>
              {ext.description}
            </p>
            <p style={{ margin: "0 0 10px 0", fontSize: 13 }}>
              <b>Version:</b> {ext.version}
            </p>

            {/* ✅ USE download_url (API or fallback) */}
            <a
              href={ext.download_url}
              style={{
                display: "inline-block",
                padding: "8px 14px",
                backgroundColor: "#000",
                color: "#fff",
                borderRadius: 6,
                textDecoration: "none",
                fontSize: 14
              }}
            >
              Install
            </a>
          </div>
        </div>
      ))}
    </main>
  );
}
