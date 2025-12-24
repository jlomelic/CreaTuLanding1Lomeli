import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <header className="navbar">
      <div className="navbar__brand">
        <span role="img" aria-label="cookie">🍪</span>
        <span>Cookie Bar</span>
      </div>

      <nav className="navbar__links">
        <a href="#">Inicio</a>
        <a href="#">Menú</a>
        <a href="#">Lo mas vendido</a>
        <a href="#">Contacto</a>
      </nav>

      <CartWidget />
    </header>
  );
};

export default NavBar;
