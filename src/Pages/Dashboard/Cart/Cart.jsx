import SectionTitle from "../../../Components/Sections/SectionTitle";
import UseCart from "../../../Hooks/UseCart"
import { RiDeleteBin6Line } from "react-icons/ri";
import Swal from "sweetalert2";
import useAxiosPublic from "../../../Hooks/useAxiosPublic";
import { Link } from "react-router-dom";

const Cart = () => {
const [cart, refetch] = UseCart();
const total = cart.reduce((sum, item) => sum + item.price, 0);
const totalPrice = Math.round(total);
const axiosPublic = useAxiosPublic();
console.log('Inside cart route');

const handleDelete = (id, name) =>{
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
      axiosPublic.delete(`/carts/${id}`)
      .then((res) => {
        if(res.data.deletedCount > 0){
          Swal.fire({
          title: "Deleted!",
          text: `${name} has been deleted.`,
          icon: "success"
        })
        refetch();
        }
      })
    }
  })
}
  return (
    <div className="m-2 lg:m-4">
      <SectionTitle subHeading="-- My Cart --" heading="Wanna Add More?"></SectionTitle>
      <div className="p-3 lg:p-10 bg-white">
        <div className="mb-4 flex justify-around items-center flex-col lg:flex-row">
          <h3 className="text-xl uppercase">Total Orders: {cart.length}</h3>
          <h3 className="text-xl uppercase">Total Price: ${totalPrice}</h3>
          {cart.length ? <Link to='/dashboard/payment'>
            <button className="bg-[#D1A054] text-white px-4 btn rounded">Pay</button>
          </Link> : <button disabled className="bg-[#D1A054] text-white px-4 btn rounded">Pay</button>
}
        </div>
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead className="bg-[#D1A054] text-white uppercase rounded-t-lg">
              <tr>
                <th>SL</th>
                <th>Item Image</th>
                <th>Item name</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {/* row 1 */}
              {cart.map((item, idx) => <tr key={item._id}>
                <th>
                  <label>
                    {idx + 1}
                  </label>
                </th>
                <td>
                  <div className="avatar">
                    <div className="mask mask-squircle h-12 w-12">
                      <img
                        src={item.image}
                        alt={item.name} />
                    </div>
                  </div>
                </td>
                <td>
                  <div>
                    <div className="font-bold">{item.name}</div>
                  </div>
                </td>
                <td>
                  $ {item.price}
                </td>
                <th>
                  <button onClick={() =>handleDelete(item._id, item.name)} className="btn bg-red-500 text-xl text-white"><RiDeleteBin6Line></RiDeleteBin6Line></button>
                </th>
              </tr>
            )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Cart