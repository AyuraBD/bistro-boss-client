import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
import { createContext, useEffect, useState } from "react"
import Auth from "../firebase/firebase.config";
import useAxiosPublic from "../Hooks/useAxiosPublic";

export const AuthContext = createContext(null);
const AuthProviders = ({children}) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const googleProvider = new GoogleAuthProvider();
  const axiosPublic = useAxiosPublic()
  const createUser = (email, password) =>{
    setLoading(true);
    return createUserWithEmailAndPassword(Auth, email, password);
  }
  const signIn = (email, password) =>{
    setLoading(true);
    return signInWithEmailAndPassword(Auth, email, password);
  }
  const googleSignin = () =>{
    setLoading(true);
    return signInWithPopup(Auth, googleProvider)
  }
  const logOut = () =>{
    setLoading(true);
    return signOut(Auth)
  }


  useEffect(() =>{
    const unsubscribe = onAuthStateChanged(Auth, currentUser =>{
      setUser(currentUser);
      if(currentUser){
        // get token and store client
        const userInfo = {email: currentUser.email}
        axiosPublic.post('/jwt', userInfo)
        .then(res => {
          if(res.data.token){
            localStorage.setItem('token', res.data.token);
            setLoading(false);
          }
        })
      }else{
        // remove token
        localStorage.removeItem('token');
        setLoading(false);
      }
    })
    return () =>{
     return unsubscribe();
    }
  },[axiosPublic])

  const userInfo = {
    loading,
    setLoading,
    user,
    createUser,
    signIn,
    googleSignin,
    logOut,

  }
  return (
    <AuthContext.Provider value={userInfo}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProviders