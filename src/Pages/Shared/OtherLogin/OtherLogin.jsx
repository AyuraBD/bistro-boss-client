import { useContext } from "react"
import { FaFacebookF, FaGithub, FaGoogle } from "react-icons/fa"
import { AuthContext } from "../../../Providers/AuthProviders";
import useAxiosPublic from "../../../Hooks/useAxiosPublic";
import { useNavigate } from "react-router-dom";

const OtherLogin = () => {
  const {googleSignin} = useContext(AuthContext);
  const axiosPublic = useAxiosPublic();
  const navigate = useNavigate();

  const handleGoogleSignin = () =>{
    googleSignin()
    .then(res => {
      const userInfo = {
        email: res.user.email, 
        name: res.user.displayName
      }
      axiosPublic.post('/users', userInfo)
      .then(res => {
        console.log(res.data);
        navigate('/');
      })
      .catch(err => console.log(err))
    })
    .catch(err => {
      console.log(err.message);
    })

  }
  return (
    <div className="flex justify-center gap-4">
      <button className="rounded-full p-2 border cursor-pointer">
        <FaFacebookF></FaFacebookF>
      </button>
      <button onClick={handleGoogleSignin} className="rounded-full p-2 border cursor-pointer">
        <FaGoogle></FaGoogle>
      </button>
      <button className="rounded-full p-2 border cursor-pointer">
        <FaGithub></FaGithub>
      </button>
    </div>
  )
}

export default OtherLogin