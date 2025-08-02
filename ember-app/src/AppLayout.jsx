import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './components/globalcomp/navbar';

const AppLayout = () => {
  const location = useLocation();

  // Routes where the Navbar should be visible
  const showNavbarRoutes = ['/', '/signup', '/login'];

  // Check if current path is in the list
  const showNavbar = showNavbarRoutes.includes(location.pathname);

  return (
    <>
      <div className='responsivewidth'>
        {showNavbar && <Navbar />}
      </div>
      <Outlet />
      {/* You can conditionally include Footer here as well */}
    </>
  );
};

export default AppLayout;

