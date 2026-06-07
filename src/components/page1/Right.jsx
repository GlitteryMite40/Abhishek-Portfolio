import React from 'react'
import Abhishek from '../../assets/Abhishek.png'
import ProfileCard from '../ProfileCard'

const Right = () => {
  return (
    <div className='ps-30 pt-5 pb-10 w-200 bg-black h-full flex items-center justify-center overflow-hidden'>
      <ProfileCard
        avatarUrl={Abhishek}
        name="Abhishek"
        title="Developer"
        handle="abhishek"
        status="Online"
        showUserInfo={true}
        onContactClick={() => console.log('Contact clicked')}
      />
    </div>
  )
}

export default Right