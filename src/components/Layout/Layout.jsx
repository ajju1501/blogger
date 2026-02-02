import React from 'react';
import NavBar from '../NavBar/NavBar';
import './Layout.css';

const Layout = ({ children, onSearch }) => {
  return (
    <div className="layout">
      <header>
        <NavBar onSearch={onSearch} />
      </header>
      <main className="main">
        {children}
      </main>
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Blogger. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;
