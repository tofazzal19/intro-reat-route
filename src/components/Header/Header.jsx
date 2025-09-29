import React from 'react';
import { Link, NavLink } from 'react-router';
import './Header.css'


const Header = () => {
    return (
        <div>
            <h3>This is header</h3>
            <nav>
               <NavLink to='/'>Home Page</NavLink>
               <NavLink to='/about'>About Page</NavLink>
               <NavLink to='/mobiles'>Mobiles Page</NavLink>
               <NavLink to='/laptops'>Laptop Pages</NavLink>
               <NavLink to='/users'>Users</NavLink>
               <NavLink to='/Users2'>Users</NavLink>
               <NavLink to='/posts'>Posts</NavLink>
            </nav>
        </div>
    );
};

export default Header; 