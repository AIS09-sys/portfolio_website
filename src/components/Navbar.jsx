const navLinks = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["contact", "Contact"]
];

function Navbar({ theme, toggleTheme, active }) {
  return (
    <header className="nav glass">
      <a href="#home" className="logo">AIS</a>
      <nav>
        {navLinks.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>{label}</a>
        ))}
      </nav>
      <button className="theme" onClick={toggleTheme} aria-label="Switch light and dark mode">
        {theme === "light" ? "☾ Dark" : "☀ Light"}
      </button>
    </header>
  );
}

export default Navbar;