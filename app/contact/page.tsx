import ThemeToggle from "../../components/ThemeToggle";
import ContactForm from "../../components/ContactForm";
import Link from "next/link";

export default function ContactPage() {
  return (
    <main>
      <h1>Contact Page</h1>

      <ThemeToggle />

      <ContactForm />

      <Link href="/">
        Back Home
      </Link>
    </main>
  );
}
