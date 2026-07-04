function Navbar() {
  return (
    <nav className="fixed top-0 w-full px-10 py-5 flex justify-between bg-[#0A192F]/80 backdrop-blur-xl z-50">
      <h1 className="text-2xl font-bold text-blue-400">SD</h1>

      <div className="flex gap-8">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;