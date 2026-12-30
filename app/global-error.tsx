"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="fr">
      <body style={{ background: "#05070A", color: "#f1f5f9", fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100vh", padding: 24 }}>
        <div style={{ textAlign: "center", maxWidth: 420 }}>
          <p style={{ fontSize: 40, fontWeight: 700, color: "#34d399" }}>Oups</p>
          <h1 style={{ fontSize: 22, marginTop: 8 }}>Une erreur inattendue est survenue</h1>
          <p style={{ color: "#94a3b8", marginTop: 8, fontSize: 14 }}>Tes données sont intactes. Tu peux réessayer.</p>
          <button onClick={reset} style={{ marginTop: 24, background: "#10b981", color: "#03130d", border: 0, borderRadius: 12, padding: "12px 20px", fontWeight: 700 }}>Réessayer</button>
        </div>
      </body>
    </html>
  );
}
