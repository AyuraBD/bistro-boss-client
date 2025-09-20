import { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { validateCaptcha } from 'react-simple-captcha';
import { AuthContext } from '../../Providers/AuthProviders';
import Loading from '../../Components/Sections/Loading/Loading';
import CaptchaEngine from '../../Components/CaptchaEngine/CaptchaEngine';
import pageBg from '../../assets/reservation/wood-grain-pattern-gray1x.png';
import loginImg from '../../assets/others/authentication2.png';
import OtherLogin from '../Shared/OtherLogin/OtherLogin';

const Login = () => {
  const [disabled, setDisabled] = useState(true);
  const [captcha, setCaptcha] = useState('');
  const {signIn, loading, setLoading} = useContext(AuthContext);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleLogin = (event) => {
    event.preventDefault();
    // Handle login logic here
    const form = event.target;
    const email = form.email.value;
    const password = form.password.value;
    setError('')
    signIn(email, password)
    .then(() => {
      setLoading(false);
      navigate(from);
      form.reset();
    })
    .catch(err => {
      setLoading(false);
      setError(err.message);
      if(err.message){
        alert('User counldnt found');
      }
    })
  }
  const handleCaptchaValidation = () => {
    
    // Validate the captcha
    if(validateCaptcha(captcha) === true){
      setDisabled(false);
    } else{
      setDisabled(true);
      alert("Captcha is not valid. Please try again.");
    }
  }

  return (
    <div className="hero bg-base-200 min-h-screen" style={{backgroundImage: `url(${pageBg})`, backgroundSize: 'cover', backgroundPosition: 'center'}}>
      <div className="hero-content flex-col lg:flex-row shadow-2xl p-8">
        <div className="text-center w-full lg:w-1/2">
          <img src={loginImg} alt="" />
        </div>
        <div className="card w-full lg:w-1/2">
          <div className='w-full shrink-0'>
            <h1 className="text-4xl text-center font-bold">Login</h1>
            <form className="card-body" onSubmit={handleLogin}>
              <fieldset className="fieldset">
                <label className="label">Email</label>
                <input type="email" name='email' className="input w-full" placeholder="Type here" />
                <label className="label">Password</label>
                <input type="password" name='password' className="input w-full" placeholder="Enter your password" />
                <div><CaptchaEngine></CaptchaEngine></div>
                <input type="text" name='captcha' value={captcha} onChange={(e) => setCaptcha(e.target.value)} className="input w-full" placeholder="Type here" />
                <p onClick={handleCaptchaValidation} className='btn' >Validate</p>
                <button disabled={disabled} type="submit" className="btn mb-2 btn-neutral mt-4">Login</button>
                {error && <p className='text-red-500 mb-2'>{error}</p>}
                <p className='text-center text-yellow-500'>New here? Create a <Link to="/signup">New Account</Link></p>
                <p className='text-center mb-1'>Or sign in with</p>
                <div>
                  <OtherLogin></OtherLogin>
                </div>
              </fieldset>
            </form>
          </div>
        </div>
        
      </div>
    </div>
  )
}

export default Login