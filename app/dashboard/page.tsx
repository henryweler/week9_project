import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <main style={{ padding: "40px" }}>
      <h1>Protected Dashboard</h1>

      <p>
        Welcome {session.user.name}
      </p>

      <p>
        This page is protected by authentication.
      </p>
    </main>
  );
}
