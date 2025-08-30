import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
  const navigate = useNavigate();
  const [userInitial, setUserInitial] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const isLoggedIn = !!localStorage.getItem('token');

  useEffect(() => {
    const initial = localStorage.getItem('userInitial');
    if (initial) {
      setUserInitial(initial.toUpperCase());
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userInitial');
    navigate('/login');
  };

  return (
    <header className="bg-red-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">🗳️ Vote System</h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/" className="hover:text-yellow-400 transition font-bold">Home</Link>
          <Link to="/vote" className="hover:text-yellow-400 transition font-bold">Vote</Link>
          <Link to="/results" className="hover:text-yellow-400 transition font-bold">Results</Link>

          {isLoggedIn ? (
            <>
              <div className="bg-yellow-400 text-red-900 font-bold rounded-full w-9 h-9 flex items-center justify-center">
                {userInitial}
              </div>
              <button
                onClick={handleLogout}
                className="bg-white text-red-900 hover:bg-yellow-400 hover:text-white px-3 py-1 rounded font-bold"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="hover:text-yellow-400 font-bold">Login</Link>
          )}
        </nav>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-white text-2xl focus:outline-none">
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-red-800 px-4 py-4 space-y-3 text-center">
          <Link to="/" onClick={() => setMenuOpen(false)} className="block text-white font-bold hover:text-yellow-400">Home</Link>
          <Link to="/vote" onClick={() => setMenuOpen(false)} className="block text-white font-bold hover:text-yellow-400">Vote</Link>
          <Link to="/results" onClick={() => setMenuOpen(false)} className="block text-white font-bold hover:text-yellow-400">Results</Link>

          {isLoggedIn ? (
            <>
              <div className="mx-auto bg-yellow-400 text-red-900 font-bold rounded-full w-9 h-9 flex items-center justify-center">
                {userInitial}
              </div>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  handleLogout();
                }}
                className="mt-2 bg-white text-red-900 hover:bg-yellow-400 hover:text-white px-3 py-1 rounded font-bold"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" onClick={() => setMenuOpen(false)} className="block text-white font-bold hover:text-yellow-400">Login</Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
