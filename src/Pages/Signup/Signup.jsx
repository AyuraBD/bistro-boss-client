import { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../Providers/AuthProviders';
import { updateProfile } from 'firebase/auth';
import Auth from '../../firebase/firebase.config';
import Loading from '../../Components/Sections/Loading/Loading';
import pageBg from '../../assets/reservation/wood-grain-pattern-gray1x.png';
import loginImg from '../../assets/others/authentication2.png';
import OtherLogin from '../Shared/OtherLogin/OtherLogin';
import Swal from 'sweetalert2';
import useAxiosPublic from '../../Hooks/useAxiosPublic';

const Signup = () => {
  const {createUser, loading} = useContext(AuthContext);
  const [error, setError] = useState('');
  const axiosPublic = useAxiosPublic();
  const navigate = useNavigate();

  const handleSignin = (e) =>{
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    createUser(email, password)
      .then(() => {
        setError('');
        form.reset();
        updateProfile(Auth.currentUser, {
          displayName: name
        })
        .then(()=>{
            const userInfo = {
              name, email
            }
            axiosPublic.post('/users', userInfo)
            .then(res => {
              if(res.data.insertedId){
                Swal.fire({
                position: 'center',
                icon: "success",
                title: `Signed up successfully`,
                showConfirmButton: false,
                timer: 1500
              })
              navigate('/');
              }
            })
            .catch(err => console.log(err))
          
        })
        .catch(err => console.log(err))
      })
      .catch(err => {
        console.error(err);
        setError(err.message);
      });
  }
  if(loading){
    return <Loading></Loading>
  }
  return (
    <div className="hero bg-base-200 min-h-screen" style={{backgroundImage: `url(${pageBg})`, backgroundSize: 'cover', backgroundPosition: 'center'}}>
      <div className="hero-content flex-col lg:flex-row shadow-2xl p-8">
        <div className="card w-full lg:w-1/2">
          <div className='w-full shrink-0'>
            <h1 className="text-4xl text-center font-bold">Sign up</h1>
            <form className="card-body" onSubmit={handleSignin}>
              <fieldset className="fieldset">
                <label className="label">Name</label>
                <input type="name" name='name' className="input w-full" placeholder="Type here" />
                <label className="label">Email</label>
                <input type="email" name='email' className="input w-full" placeholder="Type here" />
                <label className="label">Password</label>
                <input type="password" name='password' className="input w-full" placeholder="Enter your password" />
                {error && <p className='text-red-500'>{error}</p>}
                <button type="submit" className="btn btn-neutral mt-4">Sign In</button>
                <p className='text-center text-yellow-500'>Already registered? <Link to="/login">Go to log in</Link></p>
                <p className='text-center mb-1'>Or sign in with</p>
                <div>
                  <OtherLogin></OtherLogin>
                </div>
              </fieldset>
            </form>
          </div>
        </div>
        <div className="text-center w-full lg:w-1/2">
          <img src={loginImg} alt="" />
        </div>
      </div>
    </div>
  )
}

export default Signup