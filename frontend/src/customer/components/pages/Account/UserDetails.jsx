import React from 'react'
import ProfileCard from './ProfileFieldCard'

const UserDetails = () => {
  return (
    <div className='space-y-5'>
      <ProfileCard  keys={"Name"} value={"Ram Bhandari"}/>
      <ProfileCard keys={"Email"} value={"ram@gmail.com"}/>
      <ProfileCard keys={"Mobile"} value={"9876543210"}/>
    </div>
  )
}

export default UserDetails