 
 import React, { Suspense } from "react";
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
import Users from "./components/Users/Users.jsx";
import Users2 from "./components/Users2/Users2.jsx";
import UserDetails from "./components/UserDetails/UserDetails.jsx";
import Posts from "./components/Posts/Posts.jsx";
import PostDetails from "./components/PostDetails/PostDetails.jsx";

const usersPromise = fetch('https://jsonplaceholder.typicode.com/users').then(
  res => res.json()
);

const router= createBrowserRouter([
  {path: '/',
    Component: Root,
    children: [
      {index:true, Component: Home},
      {path: 'mobiles', Component:Mobiles},
      {path: 'laptops', Component:Laptops},
      {path:'about', Component:About},
      {path:'users', 
      loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
       Component:Users
      },
      {
        path: 'users2',
        element: <Suspense fallback={<span>Loading.....</span>}>
          <Users2 usersPromise={usersPromise}></Users2>

        </Suspense>
      },
      {
        path: 'users/:userId',
        loader:({params}) => fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
  
        Component: UserDetails
      },
    {
      path:'posts',
      loader: async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    return res.json();
  },
      Component: Posts
      
    },
    {
      path: 'posts/:postId',
      loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
    
      Component: PostDetails
    },
    
  
 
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
   
  },
  
  {
      path: '*',
      element: <h3>Page Not Found: 404 Status</h3>
    }

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <Suspense fallback={'Loading ...'}><RouterProvider router={router}></RouterProvider></Suspense>
  </StrictMode>,
)
