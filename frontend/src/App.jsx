import { Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Loading from './components/loading/Loading.jsx'

//LAYOUT
import Layout from './Layouts/Layout.jsx'

//PAGES
import {  Home,Contact,About, Reviews,Location,Menu, ErrorPage } from './pages/index.js'


const router = createBrowserRouter([
  {
    path: '/',
    element: <Suspense fallback={<Loading />}><Layout /></Suspense>,
    errorElement: <ErrorPage />, // Catches errors within the Layout and children
    children: [
      { index: true, element: <Home /> },
      { path: '/about-us', element: <About /> },
      { path: '/menu', element: <Menu /> },
      { path: '/contact', element: <Contact /> },
      { path: '/reviews', element: <Reviews /> },
      { path: '/location', element: <Location /> },
    ],
  }
]);

function App() {
    return (
  <div className="app">
     <RouterProvider router={router} />
    </div>
    )
}

export default App
