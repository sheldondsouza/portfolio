function Contact() {
  return (
 <section
  id="contact"
  className="relative z-10 px-20 py-24 bg-[#050816]"
>
      <h2 className="text-4xl font-bold text-blue-400">Contact</h2>

      <p className="mt-6 text-gray-300 text-lg">
        Let’s connect and build something impactful.
      </p>

      <div className="flex justify-center gap-10 mt-10 text-4xl">
        <a
          href="https://github.com/sheldondsouza"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-full bg-white/10 border border-blue-300 hover:scale-110 hover:bg-blue-500 transition duration-300"
        >
          🐙
        </a>

        <a
          href="https://www.linkedin.com/in/sheldon-dsouza-144487292/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-full bg-white/10 border border-blue-300 hover:scale-110 hover:bg-blue-500 transition duration-300"
        >
          💼
        </a>

        <a
          href="mailto:sheldondsouza860@gmail.com"
          className="p-4 rounded-full bg-white/10 border border-blue-300 hover:scale-110 hover:bg-blue-500 transition duration-300"
        >
          ✉️
        </a>
      </div>

      <div className="mt-10 text-gray-400 space-y-2">
        <p>Email: sheldondsouza860@gmail.com</p>
        <p>Location: Mysuru, Karnataka</p>
      </div>

      <p className="mt-10 text-gray-500 text-sm">
        © 2026 Sheldon Dsouza. Built with React + Tailwind.
      </p>
    </section>
  );
}

export default Contact;