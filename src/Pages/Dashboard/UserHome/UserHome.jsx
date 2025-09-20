import React, { useContext } from 'react'
import { AuthContext } from '../../../Providers/AuthProviders'

const UserHome = () => {
  const {user} = useContext(AuthContext);
  return (
    <div className='py-6 px-6 lg:px-10'>
      <h3 className="text-3xl"><span>Hi, Welcome </span>{user?.displayName ? user?.displayName : "Back"}</h3>
    </div>
  )
}

export default UserHome