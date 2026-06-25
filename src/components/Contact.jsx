function Contact() {
  return (
    <section
      id="contact"
      className="max-w-6xl mx-auto px-8 py-24"
    >
      <h2 className="text-4xl font-bold text-blue-500 mb-8">
        Contact
      </h2>

      <div className="space-y-4 text-lg">

        <p>
          <strong>Email:</strong>{" "}
          <a
            href="mailto:mohanrajd147@gmail.com"
            className="text-blue-500 hover:underline"
          >
            mohanrajd147@gmail.com
          </a>
        </p>

        <p>
          <strong>Phone:</strong>{" "}
          <a
            href="tel:+919345559037"
            className="text-blue-500 hover:underline"
          >
            +91 9345559037
          </a>
        </p>

        <p>
          <strong>GitHub:</strong>{" "}
          <a
            href="https://github.com/Mohanrajd147"
            target="_blank"
            rel="noreferrer"
            className="text-blue-500 hover:underline"
          >
            Mohanrajd147
          </a>
        </p>

        <p>
          <strong>LinkedIn:</strong>{" "}
          <a
            href="https://www.linkedin.com/in/link-mohanraj/"
            target="_blank"
            rel="noreferrer"
            className="text-blue-500 hover:underline"
          >
            View Profile
          </a>
        </p>

      </div>
    </section>
  );
}

export default Contact;