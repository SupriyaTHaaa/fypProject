import React from 'react'
import ProfileCard from './ProfileFieldCard'
import store, { useAppSelector } from '../../../../Redux Toolkit/store'

const UserDetails = () => {
  const {user} = useAppSelector(store=>store)
  return (
    <div className='space-y-5'>
      <ProfileCard  keys={"Name"} value={user.user?.fullName}/>
      <ProfileCard keys={"Email"} value={user.user?.email}/>
      <ProfileCard keys={"Mobile"} value={user.user?.mobile || "not provided"}/>
    </div>
  )
}

export default UserDetails