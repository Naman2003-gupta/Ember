// App.jsx

import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AppLayout from './AppLayout';
import Home from './Pages/Home/Home';
import Login from './Pages/Login/Page';
import Signup from './Pages/signup/page';
import PrivacyPolicy from './Pages/privacypolicy/page';
import Help from './Pages/Help/page'
import Dashboard from './Pages/Dashboard/page'
import Chatting from './Pages/chatpage/page'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/login',
        element: <Login />,
      },
      {
        path: '/signup',
        element: <Signup />,
      },
      {
        path: '/privacy',
        element: <PrivacyPolicy />,
      },
      {
        path: '/help',
        element: <Help />,
      },
      {
        path: '/dashboard',
        element: <Dashboard />,
      },
      {
        path: '/Chat',
        element: <Chatting />,
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;



