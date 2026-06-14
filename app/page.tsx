import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "40px" }}>
      <h1>Week 9 Authentication Project</h1>

      <p>
        This project demonstrates authentication,
        protected routes, OWASP security practices,
        and performance testing.
      </p>

      <br />

      <Link href="/login">
        Go to Login
      </Link>

      <br />
      <br />

      <Link href="/dashboard">
        Go to Protected Dashboard
      </Link>
    </main>
  );
}
