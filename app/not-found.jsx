import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        background: "url('/images/hero.jpg') center/cover no-repeat",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Overlay contenu */}
      <section
        style={{
          flex: 1,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            textAlign: "center",
            padding: "2rem",
            background: "rgba(0, 0, 0, 0.55)",
          }}
        >
          <Link href="/">
            <div
              style={{
                position: "absolute",
                top: "20px",
                left: "28px",
                color: "white",
                fontWeight: "700",
                fontSize: "1rem",
                letterSpacing: "0.05em",
              }}
            >
              LES PETITS PLATS ®
            </div>
          </Link>

          <h1
            style={{
              fontSize: "70px",
              fontWeight: "400",
              color: "rgba(255, 209, 91, 1)",
            }}
          >
            404 :(
          </h1>

          <p
            style={{
              fontSize: "40px",
              color: "white",
            }}
          >
            La page que vous demandez est introuvable.
          </p>
        </div>
      </section>

      {/* Footer collé en bas */}
      <footer
        style={{
          textAlign: "center",
          padding: "1rem",
          color: "white",
          marginTop: "auto",
          background: "rgba(0, 0, 0, 0.55)",
        }}
      >
        <p>Copyright © 2025 - Les Petits Plats</p>
      </footer>
    </main>
  );
}