import React, { useContext } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AuthContext } from '../../../Providers/AuthProviders'
import { FaShoppingCart } from 'react-icons/fa';
import UseCart from '../../../Hooks/UseCart';
import useAdmin from '../../../Hooks/useAdmin';

const Header = () => {
  const {user, logOut} = useContext(AuthContext);
  const [isAdmin] = useAdmin();
  console.log(isAdmin)
  const [cart] = UseCart();

  const navLinks = <>
    <li><NavLink className="text-white" to="/">Home</NavLink></li>
    <li><NavLink className="text-white" to="/menu">Our menu</NavLink></li>
    <li><NavLink className="text-white" to='/order/salad'>Order food</NavLink></li>
    <li><NavLink className="text-white" to='/contact'>Contact</NavLink></li>
    {user && <li><NavLink className="text-white" to={`/dashboard/${isAdmin ? 'adminHome' : 'userHome'}`}>Dashboard</NavLink></li>}
    <li><NavLink to='/dashboard/cart'>
      <button className='btn'>
        <FaShoppingCart className='mr-2'></FaShoppingCart>
        <div className='badge badge-secondary'>{cart.length}</div>
      </button>
    </NavLink></li>
  </>
  const handleSignOut = () =>{
    logOut()
    .then(() => {

    })
    .catch(() =>{

    })
  }
  return (
    <div className="navbar fixed z-10 bg-black opacity-70 shadow-sm max-w-screen-xl">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            {navLinks}
          </ul>
        </div>
        <Link to='/' className="text-white text-xl">BISTRO BOSS</Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {navLinks}
        </ul>
      </div>
      <div className="navbar-end">
        {user ? 
          <div className='flex justify-center items-center'>
            <li><Link className='text-white mr-2' to="/profile">{user.displayName}</Link></li>
            <button onClick={handleSignOut} className='text-white btn btn-warning'>Log out</button>
          </div> :
          <li><Link className='text-white' to="/login">Log in</Link></li>
          }
      </div>
    </div>
  )
}

export default Header