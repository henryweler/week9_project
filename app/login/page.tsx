import { signIn } from "@/auth";

export default function LoginPage() {
  return (
    <main style={{ padding: "40px" }}>
      <h1>Week 9 Login</h1>

      <form
        action={async (formData) => {
          "use server";

          await signIn("credentials", {
            username: formData.get("username"),
            password: formData.get("password"),
            redirectTo: "/dashboard",
          });
        }}
      >
        <div>
          <label>Username</label>
          <br />
          <input name="username" required />
        </div>

        <br />

        <div>
          <label>Password</label>
          <br />
          <input
            type="password"
            name="password"
            required
          />
        </div>

        <br />

        <button type="submit">
          Sign In
        </button>
      </form>

      <br />

      <p>
        Username: admin
      </p>

      <p>
        Password: password
      </p>
    </main>
  );
}
