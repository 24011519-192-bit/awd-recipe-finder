"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const router = useRouter();
  const pathname = usePathname(); // for active link

  // Check login status and listen for changes
  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("authToken");
      setIsLoggedIn(!!token);
    };

    checkAuth();

    window.addEventListener("storage", checkAuth);
    window.addEventListener("authChange", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("authChange", checkAuth);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");
    setIsLoggedIn(false);

    window.dispatchEvent(new Event("authChange"));
    router.push("/");
  };

  // Helper for active class (NavLink replacement)
  const isActive = (path) => pathname === path;

  return (
    <header className="header">
      <div className="logo">
        <Link href="/">RecipeFinder</Link>
      </div>

      <nav className={`nav ${menuOpen ? "open" : ""}`}>
        <Link
          href="/"
          className={isActive("/") ? "active" : ""}
          onClick={() => setMenuOpen(false)}
        >
          Home
        </Link>

        <Link
          href="/about"
          className={isActive("/about") ? "active" : ""}
          onClick={() => setMenuOpen(false)}
        >
          About Us
        </Link>

        <Link
          href="/services"
          className={isActive("/services") ? "active" : ""}
          onClick={() => setMenuOpen(false)}
        >
          Services
        </Link>

        <Link
          href="/contact"
          className={isActive("/contact") ? "active" : ""}
          onClick={() => setMenuOpen(false)}
        >
          Contact Us
        </Link>

        {/* Dashboard always visible for demo */}
        <Link
          href="/dashboard"
          className={isActive("/dashboard") ? "active" : ""}
          onClick={() => setMenuOpen(false)}
        >
          Dashboard
        </Link>

        {isLoggedIn ? (
          <></>
        ) : (
          <>
            <Link
              href="/login"
              className={isActive("/login") ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              Login
            </Link>

            <Link
              href="/register"
              className={isActive("/register") ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              Register
            </Link>
          </>
        )}
      </nav>

      <div className="header-controls">
        {isLoggedIn ? (
          <button
            className="logout-btn-header"
            onClick={handleLogout}
            title="Logout"
          >
            Logout
          </button>
        ) : (
          <Link href="/login" className="login-btn-header">
            Login
          </Link>
        )}

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          title="Menu"
        >
          ☰
        </button>
      </div>
    </header>
  );
}

export default Header;
