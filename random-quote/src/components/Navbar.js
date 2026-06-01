function Navbar({ handleLogout }) {

  return (
    <nav className="navbar">

      <h2>✨ Quotes App</h2>

      <button
        className="logout-button"
        onClick={handleLogout}
      >
        Logout
      </button>

    </nav>
  );
}

export default Navbar;