import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js"
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../Providers/AuthProviders";
import UseAxiosSecure from "../../../Hooks/UseAxiosSecure";
import UseCart from "../../../Hooks/UseCart";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const CheckoutForm = () => {
  const [error, setError] = useState('');
  const [clientSecret, setClientSecret] = useState('');
  const [transactionId, setTransactionId] = useState();
  const stripe = useStripe();
  const elements = useElements();
  const {user} = useContext(AuthContext);
  const axiosSecure = UseAxiosSecure();
  const [cart, refetch] = UseCart();
  const navigate = useNavigate();
  const price = Math.floor(cart.reduce((total, item)=> total + item.price, 0));
  console.log(price);
  useEffect(()=>{
    if(price > 0){
      axiosSecure.post('/create-payment-intent', {price})
      .then(res => {
        console.log(res.data.clientSecret);
        setClientSecret(res.data.clientSecret);
      })
      .catch(err => setError(err.message));
    }

  },[axiosSecure, price]);
  const handleSubmit = async(e) =>{
    e.preventDefault();
    if(!stripe || !elements){
      return;
    }
    const card = elements.getElement(CardElement);
    if(card === null){
      return;
    }
    const {error, paymentMethod} = await stripe.createPaymentMethod({
      type: 'card',
      card
    })
    if(error){
      console.log('payment error', error);
      setError(error.message);
    }else{
      console.log('payment method', paymentMethod);
      setError('');
    }
    // Confirm payment
    const {paymentIntent, error: confirmError} = await stripe.confirmCardPayment(clientSecret, {
      payment_method:{
        card: card,
        billing_details: {
          email: user?.email || 'anonymous',
          name: user?.displayName || 'anonymous'
        }
      }
    })
    if(confirmError){
      console.log('Confirm error', confirmError);
      setError(confirmError.message);
    }else{
      console.log('payment Intent', paymentIntent);
      if(paymentIntent.status === 'succeeded'){
        setTransactionId(paymentIntent.id);
        const paymentDetails = {
          email: user.email,
          price: price,
          transactionId: paymentIntent.id,
          date: new Date(),// utc date convert. use momnet JS
          cartIds: cart.map(item => item._id),
          menuItemIds: cart.map(item => item.menuId),
          status: 'Pending'
        }
        const res = await axiosSecure.post('/payments', paymentDetails);
        console.log(res.data);
        refetch();
        if(res.data?.insertedId){
          Swal.fire({
            position: "center",
            icon:'success',
            title:'Thank you for ordering',
            showConfirmButton: false,
            timer: 1500,
          })
          navigate('/dashboard/paymentHistory');
        }
      }
    }

  }
  return (
    <form onSubmit={handleSubmit}>
      <CardElement
        options={{
          style: {
            base: {
              fontSize: '16px',
              color: '#424770',
              '::placeholder': {
                color: '#aab7c4',
              },
            },
            invalid: {
              color: '#9e2146',
            },
          },
        }}
      />
      <button className="btn btn-sm btn-primary my-4" type="submit" disabled={!stripe || !clientSecret}>
        Pay
      </button>
      <div>
        <p className="text-red-500">{error}</p>
      </div>
      {transactionId && <p>{transactionId}</p>}
    </form>
  )
}

export default CheckoutForm