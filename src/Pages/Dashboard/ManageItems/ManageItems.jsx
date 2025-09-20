import React from 'react'
import SectionTitle from '../../../Components/Sections/SectionTitle'
import useMenu from '../../../Hooks/UseMenu'
import { FaEdit, FaTrashAlt } from 'react-icons/fa';
import Swal from 'sweetalert2';
import UseAxiosSecure from '../../../Hooks/UseAxiosSecure';
import { Link } from 'react-router-dom';

const ManageItems = () => {
  const [menu, refetch] = useMenu();
  const axiosSecure = UseAxiosSecure();
  const handleDeletemenu = item =>{
    Swal.fire({
      title: "Are you sure?",
      text:"You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#D1A054",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then( async (result) => {
      if(result.isConfirmed){
        const res = await axiosSecure.delete(`/menu/${item._id}`);
        console.log(res.data);
        if(res.data.deletedCount > 0){
            refetch();
            Swal.fire({
              position: 'center',
              icon: "success",
              title: `${item.name} has been deleted.`,
              showConfirmButton: false,
              timer: 1500
            })
          }
      }
    })
  }
  return (
    <div>
      <SectionTitle heading="Manage all items" subHeading="--- Hurry up ---"></SectionTitle>
      <div className='py-6 px-6 lg:px-10'>
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>SL</th>
                <th>Image</th>
                <th>Item name</th>
                <th>Price</th>
                <th>Update</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {/* row 1 */}
              {menu.map((item, idx) => <tr key={item._id}>
                <td>{idx +1}</td>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src={item.image}
                          alt={item.name} />
                      </div>
                    </div>
                  </div>
                </td>
                <td>
                  <h3>{item.name}</h3>
                </td>
                <td>
                  <p className='text-right'>${item.price}</p>
                </td>
                <td>
                  <Link to={`/dashboard/updateMenu/${item._id}`} className='bg-red-100 flex justify-center items-center py-2 px-1 rounded-md cursor-pointer'>
                    <FaEdit className='text-red-600'></FaEdit>
                  </Link>
                </td>
                <th>
                  <button onClick={()=>handleDeletemenu(item)} className='bg-red-100 p-2 rounded-md cursor-pointer'>
                    <FaTrashAlt className='text-red-600'></FaTrashAlt>
                  </button>
                </th>
              </tr>)}
              
            </tbody>
            {/* foot */}
          </table>
        </div>
      </div>
    </div>
  )
}

export default ManageItems