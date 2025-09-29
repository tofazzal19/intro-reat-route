 
 import React from "react";
 import ReactDOM from "react-dom/client";
 
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "./components/Root/Root.jsx";
import Home from "./components/Home/Home.jsx";
import Mobiles from "./components/Mobiles/Mobiles.jsx";
import Laptops from "./components/Laptops/Laptops.jsx";
import About from "./components/About/About.jsx";



const router= createBrowserRouter([
  {path: '/',
    Component: Root,
    children: [
      {index:true, Component: Home},
      {path: 'mobiles', Component:Mobiles},
      {path: 'laptops', Component:Laptops},
      {path:'about', Component:About}

    ]
  },
  {
    path: 'aboutme',
    element: <div>About me here</div>

  },
  {
     path: 'app',
     Component: App
  },

  {
    path: '/app2',
    element: <App></App>
   
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
