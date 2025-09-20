import Swal from "sweetalert2";
import UseAuth from "../../../Hooks/UseAuth";
import { useLocation, useNavigate } from "react-router-dom";
import UseAxiosSecure from "../../../Hooks/UseAxiosSecure";
import UseCart from "../../../Hooks/UseCart";

export const FoodCard = ({item}) => {
  const {_id, name, image, price, recipe} = item;
  const {user} = UseAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const axiosSecure = UseAxiosSecure();
  const [,refetch] = UseCart();

  const handleAddToCart = () =>{
    if(user && user.email){
      const cartItem = {
        menuId: _id,
        email: user.email,
        name,
        image,
        price
      }
      axiosSecure.post('/carts', cartItem)
      .then(res => {
        console.log(res.data)
        if(res.data.insertedId){
          Swal.fire({
            position: 'center',
            icon: "success",
            title: `${name} added to the cart`,
            showConfirmButton: false,
            timer: 1500
          })
          // Refetch the cart
          refetch();
        }
      })
      .catch(err => console.log(err.message))

    }else{
      Swal.fire({
        title: "You are not logged in",
        text: "Please log in to add to the cart",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, login"
      }).then((result) => {
        if (result.isConfirmed) {
          navigate('/login', {state: {from: location}});
        }
      });
    }
  }
  return (
      <div className="bg-base-200 px-3">
        <div className="">
          <div className="relative">
            <img
              src={image}
              className="w-full mb-3"
            />
            <p className="bg-black absolute top-3 right-3 text-white py-1 px-4">${price}</p>
          </div>
          <div className='text-center py-6'>
            <h1 className="text-3xl font-bold">{name}</h1>
            <p className="py-2">
              {recipe}
            </p>
            <button onClick={handleAddToCart} className="btn btn-outline border-0 border-b-3 uppercase">Add to cart</button>
          </div>
        </div>
      </div>
  )
}
