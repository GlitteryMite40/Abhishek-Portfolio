import React from 'react'
import Abhishek from '../../assets/Abhishek.png'
import ProfileCard from '../ProfileCard'

const Right = () => {
  return (
    <div className='w-full lg:w-[45%] bg-black flex items-center justify-center py-6 lg:py-0 overflow-hidden'>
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