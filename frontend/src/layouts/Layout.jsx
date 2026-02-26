import React from 'react'
import {Outlet } from 'react-router-dom';
import Navabar from '../components/navbar/Navabar'
import Footer from '../components/footer/Footer'

const Layout = () => {
  return (
    <div>
        <Navabar />
        <Outlet />
        <Footer />
    </div>
  )
}

export default Layout