"use client";

export default function ContactForm() {
  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const form =
      event.currentTarget;

    const email =
      (
        form.elements.namedItem("email")
        as HTMLInputElement
      ).value;

    const message =
      (
        form.elements.namedItem("message")
        as HTMLInputElement
      ).value;

    const result =
      document.getElementById("result");

    if (
      email.trim() === "" ||
      message.trim() === ""
    ) {
      result!.textContent =
        "Please complete all fields.";
      return;
    }

    result!.textContent =
      "Form submitted successfully!";
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
        />

        <br />

        <textarea
          name="message"
          placeholder="Message"
          required
        />

        <br />

        <button type="submit">
          Submit
        </button>
      </form>

      <p
        id="result"
        aria-live="polite"
      ></p>
    </>
  );
}
