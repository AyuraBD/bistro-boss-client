import { FaBook, FaCalendar, FaEnvelope, FaHamburger, FaHome, FaList, FaShoppingCart, FaUsers, FaUtensils } from 'react-icons/fa'
import { GiHamburgerMenu, GiShoppingBag } from 'react-icons/gi'
import { MdReviews } from 'react-icons/md'
import { NavLink, Outlet } from 'react-router-dom'
import useAdmin from '../Hooks/useAdmin'
import './Dashboard.css'

const Dashboard = () => {

  const [isAdmin] = useAdmin();

  return (
    <div className='flex dashboad-nav bg-slate-100'>
      {/* Dashboard side bar */}
      <div className="w-64 min-h-screen bg-orange-400 px-4 py-10">
        <div className='mb-8'>
          <h3 className='text-3xl font-semibold'>BISTRO BOSS</h3>
          <p className='tracking-[10px]'>RESTAURANT</p>
        </div>
        <ul>
          {isAdmin && isAdmin ? <>
          <li>
            <NavLink to='/dashboard/adminHome' className='flex justify-start items-center text-xl py-2 mb-2 hover:text-white duration-400'>
              <FaHome className='mr-2'></FaHome>
              <span className='uppercase'>Admin home</span>
            </NavLink>
          </li>
          <li>
            <NavLink to='/dashboard/addItems' className='flex justify-start items-center text-xl py-2 mb-2 hover:text-white duration-400'>
              <FaUtensils className='mr-2'></FaUtensils>
              <span className='uppercase'>Add items</span>
            </NavLink>
          </li>
          <li>
            <NavLink to='/dashboard/manageItems' className='flex justify-start items-center text-xl py-2 mb-2 hover:text-white duration-400'>
              <FaList className='mr-2'></FaList>
              <span className='uppercase'>Manage items</span>
            </NavLink>
          </li>
          <li>
            <NavLink to='/dashboard/manageBookings' className='flex justify-start items-center text-xl py-2 mb-2 hover:text-white duration-400'>
              <FaBook className='mr-2'></FaBook>
              <span className='uppercase'>Manage bookings</span>
            </NavLink>
          </li>
          <li>
            <NavLink to='/dashboard/users' className='flex justify-start items-center text-xl py-2 mb-2 hover:text-white duration-400'>
              <FaUsers className='mr-2'></FaUsers>
              <span className='uppercase'>All users</span>
            </NavLink>
          </li>
          </> :
          <>
          <li>
            <NavLink to='/dashboard/userHome' className='flex justify-start items-center text-xl py-2 mb-2 hover:text-white duration-400'>
              <FaHome className='mr-2'></FaHome>
              <span className='uppercase'>My home</span>
            </NavLink>
          </li>
          <li>
            <NavLink to='/dashboard/paymentHistory' className='flex justify-start items-center text-xl py-2 mb-2 hover:text-white duration-400'>
              <FaHome className='mr-2'></FaHome>
              <span className='uppercase'>Payment History</span>
            </NavLink>
          </li>
          <li>
            <NavLink to='/dashboard/reservation' className='flex justify-start items-center text-xl py-2 mb-2 hover:text-white duration-400'>
              <FaCalendar className='mr-2'></FaCalendar>
              <span className='uppercase'>Reservation</span>
            </NavLink>
          </li>
          <li>
            <NavLink to='/dashboard/cart' className='flex justify-start items-center text-xl py-2 mb-2 hover:text-white duration-400'>
              <FaShoppingCart className='mr-2'></FaShoppingCart>
              <span className='uppercase'>My cart</span>
            </NavLink>
          </li>
          <li>
            <NavLink to='/dashboard/reservation' className='flex justify-start items-center text-xl py-2 mb-2 hover:text-white duration-400'>
              <MdReviews className='mr-2'></MdReviews>
              <span className='uppercase'>Add review</span>
            </NavLink>
          </li>
          <li>
            <NavLink to='/dashboard/reservation' className='flex justify-start items-center text-xl py-2 mb-2 hover:text-white duration-400'>
              <FaList className='mr-2'></FaList>
              <span className='uppercase'>My Booking</span>
            </NavLink>
          </li>
          </>}
          <div className='divider'></div>
          {/* Shared navlinks */}
          <li>
            <NavLink to='/' className='flex justify-start items-center text-xl py-2 mb-2 hover:text-white duration-400'>
              <FaHome className='mr-2'></FaHome>
              <span className='uppercase'>Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink to='/order/salad' className='flex justify-start items-center text-xl py-2 mb-2 hover:text-white duration-400'>
              <GiHamburgerMenu className='mr-2'></GiHamburgerMenu>
              <span className='uppercase'>Menu</span>
            </NavLink>
          </li>
          <li>
            <NavLink to='/menu' className='flex justify-start items-center text-xl py-2 mb-2 hover:text-white duration-400'>
              <GiShoppingBag className='mr-2'></GiShoppingBag>
              <span className='uppercase'>Shop</span>
            </NavLink>
          </li>
          <li>
            <NavLink to='/contact' className='flex justify-start items-center text-xl py-2 mb-2 hover:text-white duration-400'>
              <FaEnvelope className='mr-2'></FaEnvelope>
              <span className='uppercase'>Contact</span>
            </NavLink>
          </li>
        </ul>
      </div>
      <div className='flex-1'>
        <Outlet></Outlet>
      </div>
    </div>
  )
}

export default Dashboard