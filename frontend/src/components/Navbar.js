function Navbar() {
  const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <h3>TaskFlow</h3>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Navbar;