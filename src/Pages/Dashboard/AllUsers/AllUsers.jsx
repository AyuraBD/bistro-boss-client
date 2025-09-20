import { useQuery } from '@tanstack/react-query'
import UseAxiosSecure from '../../../Hooks/UseAxiosSecure'
import { FaTrashAlt, FaUsers } from 'react-icons/fa';
import Swal from 'sweetalert2';

const AllUsers = () => {
  const axiosSecure = UseAxiosSecure();

  const {data : users = [], refetch} = useQuery({
    queryKey: ['users'],
    queryFn: async () =>{
      const res = await axiosSecure.get('/users');
      return res.data;
    }
  })
  const handleMakeAdmin = user =>{
    axiosSecure.patch(`/users/admin/${user._id}`)
    .then(res =>{
      if(res.data.modifiedCount > 0){
        refetch();
        Swal.fire({
            title: "Updated",
            text: `${user.name} has been updated to admin.`,
            icon: "success"
          })
      }
    })
  }

  const handleDeleteUser = (user) =>{
    Swal.fire({
      title: "Are you sure?",
      text:"You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#D1A054",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if(result.isConfirmed){
        axiosSecure.delete(`/users/${user._id}`)
        .then((res) => {
          if(res.data.deletedCount > 0){
            refetch();
            Swal.fire({
            title: "Deleted!",
            text: `${user.name} has been deleted.`,
            icon: "success"
          })
          }
        })
      }
    })
  }
  return (
    <div className='px-4 lg:px-8 py-4'>
      <div className='mb-4'>
        <h2 className='text-2xl font-semibold '>All Users: {users.length}</h2>
      </div>
      <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
        <table className="table w-full">
          {/* head */}
          <thead>
            <tr>
              <th>SL</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}
            {
              users.map((user, idx) => <tr key={user._id}>
              <th>{idx + 1}</th>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                {user?.role === "admin" ? 'Admin' : <button onClick={()=>handleMakeAdmin(user)} className='bg-primary-color p-2 rounded-md cursor-pointer'>
                <FaUsers className='text-white'></FaUsers>
                </button>}
              </td>
              <td>
                <button onClick={()=>handleDeleteUser(user)} className='bg-red-100 p-2 rounded-md cursor-pointer'>
                <FaTrashAlt className='text-red-600'></FaTrashAlt>
                </button>
              </td>
            </tr>)
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AllUsers