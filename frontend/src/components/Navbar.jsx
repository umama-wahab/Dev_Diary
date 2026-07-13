import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HiOutlinePencilSquare, HiOutlineUser, HiOutlineArrowRightOnRectangle, HiBars3, HiXMark, HiOutlineSquares2X2 } from 'react-icons/hi2';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setDropdownOpen(false);
  };

  const navLink = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-150 ${
      isActive
        ? 'text-[#2563EB]'
        : 'text-[#64748B] hover:text-[#0F172A]'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E2E8F0]">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center">
            <HiOutlinePencilSquare className="text-white w-4 h-4" />
          </span>
          <span className="font-bold text-[#0F172A] text-lg tracking-tight">DevDiary</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" end className={navLink}>Home</NavLink>
          <NavLink to="/blogs" className={navLink}>Explore</NavLink>
          {user && <NavLink to="/dashboard" className={navLink}>Dashboard</NavLink>}
        </div>

        {/* Desktop right */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <Link
                to="/create"
                className="flex items-center gap-2 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] px-4 py-2 rounded-lg transition-colors duration-150"
              >
                <HiOutlinePencilSquare className="w-4 h-4" />
                Write
              </Link>
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="w-9 h-9 rounded-full bg-[#2563EB] text-white text-sm font-bold flex items-center justify-center hover:bg-[#1D4ED8] transition-colors"
                >
                  {user.fullName?.[0]?.toUpperCase() || 'U'}
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white border border-[#E2E8F0] rounded-xl shadow-lg py-1 z-50">
                    <div className="px-4 py-3 border-b border-[#E2E8F0]">
                      <p className="text-sm font-semibold text-[#0F172A]">{user.fullName}</p>
                      <p className="text-xs text-[#94A3B8]">@{user.username}</p>
                    </div>
                    <Link
                      to="/dashboard"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
                    >
                      <HiOutlineSquares2X2 className="w-4 h-4" /> Dashboard
                    </Link>
                    <Link
                      to="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
                    >
                      <HiOutlineUser className="w-4 h-4" /> Profile
                    </Link>
                    <Link
                      to="/manage"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
                    >
                      <HiOutlinePencilSquare className="w-4 h-4" /> My Posts
                    </Link>
                    <div className="border-t border-[#E2E8F0] mt-1">
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-[#EF4444] hover:bg-[#FEF2F2] transition-colors"
                      >
                        <HiOutlineArrowRightOnRectangle className="w-4 h-4" /> Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-[#64748B] hover:text-[#0F172A] transition-colors"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] px-4 py-2 rounded-lg transition-colors duration-150"
              >
                Get started
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden p-2 text-[#64748B]"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <HiXMark className="w-5 h-5" /> : <HiBars3 className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#E2E8F0] px-4 py-4 flex flex-col gap-3">
          <NavLink to="/" end className={navLink} onClick={() => setMobileOpen(false)}>Home</NavLink>
          <NavLink to="/blogs" className={navLink} onClick={() => setMobileOpen(false)}>Explore</NavLink>
          {user && <NavLink to="/dashboard" className={navLink} onClick={() => setMobileOpen(false)}>Dashboard</NavLink>}
          {user ? (
            <>
              <Link to="/create" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-[#2563EB]">Write a post</Link>
              <Link to="/profile" onClick={() => setMobileOpen(false)} className="text-sm text-[#64748B]">Profile</Link>
              <button onClick={handleLogout} className="text-left text-sm text-[#EF4444]">Sign out</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMobileOpen(false)} className="text-sm text-[#64748B]">Sign in</Link>
              <Link to="/register" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-[#2563EB]">Get started</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
