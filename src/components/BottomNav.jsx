import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Ticket, CalendarDays, Search, User } from 'lucide-react';
import './BottomNav.css';

const BottomNav = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  }, [location]);

  return (
    <div className="bottom-nav d-lg-none shadow-lg">
      <Link to="/" className={`nav-item ${currentPath === '/' || currentPath === '/Home' ? 'active' : ''}`}>
        <Home size={24} />
        <span>Beranda</span>
      </Link>

      <Link to={isLoggedIn ? "/MyTickets" : "/SignIn"} className={`nav-item ${currentPath === '/MyTickets' ? 'active' : ''}`}>
        <Ticket size={24} />
        <span>Aktivitas</span>
      </Link>
      
      {/* Center Prominent Button */}
      <Link to="/Event" className="nav-item center-btn-wrapper">
        <div className="center-btn">
          <CalendarDays size={28} color="white" />
        </div>
        <span style={{marginTop: '35px'}}>Event</span>
      </Link>

      <Link to="/Event" className={`nav-item ${currentPath === '/Search' ? 'active' : ''}`}>
        <Search size={24} />
        <span>Temukan</span>
      </Link>

      <Link to={isLoggedIn ? "/profile" : "/SignIn"} className={`nav-item ${currentPath === '/profile' ? 'active' : ''}`}>
        <User size={24} />
        <span>Akun Saya</span>
      </Link>
    </div>
  );
};

export default BottomNav;
