import { useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8787";

type Status = "idle" | "loading" | "success" | "error";

function App() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch(`${API_URL}/waitlist`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error ?? "Something went wrong");
      }

      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
    }
  };

  return (
    <div className="wl-container">
      <div className="wl-card">
        <span className="wl-badge">Cloudflare Workers · Platzi</span>

        <h1 className="wl-title">Waitly</h1>

        <p className="wl-subtitle">
          Aprende a construir aplicaciones edge-first con el curso de Cloudflare
          Workers en Platzi. Sé el primero en acceder.
        </p>

        {status === "success" ? (
          <div className="wl-success-card">
            <span className="wl-success-icon">🎉</span>
            <p className="wl-success-title">¡Estás en la lista!</p>
            <p className="wl-success-text">
              Te avisaremos cuando el curso esté disponible.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="wl-form">
            <div className="wl-input-group">
              <input
                type="email"
                className="wl-input"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === "loading"}
                required
              />
              <button
                type="submit"
                className="wl-button"
                disabled={status === "loading"}
              >
                {status === "loading" ? "Guardando…" : "Únete"}
              </button>
            </div>
            {status === "error" && (
              <p className="wl-error-message">{errorMsg}</p>
            )}
          </form>
        )}

        <p className="wl-footer-text">
          Sin spam. Solo un aviso cuando lancemos.
        </p>
      </div>
    </div>
  );
}

export default App;
