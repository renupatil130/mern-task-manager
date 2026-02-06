function Navbar() {
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem",
        backgroundColor: "#222",
        color: "white",
      }}
    >
      <h3>Task Manager</h3>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Navbar;

