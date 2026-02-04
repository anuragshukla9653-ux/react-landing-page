import React from 'react'

const Nav = () => {
  return (
    <div className='navbar flex p-4 align-middle justify-between'>
        <div className='nav text-amber-50 font-semibold text-2xl'>
            Horizon Courts
        </div>
        <div className='compo flex align-middle leading-7 justify-between gap-6'>
            <div className='h-8 w-20 border-1 rounded-2xl flex align-middle justify-center'>About Us</div>
            <div>Service</div>
            <div>Coaches</div>
            <div>Events</div>
            <div>Contacts</div>
        </div>
        <div className='h-8 w-23 bg-amber-50 font-bold text-[rgba(0,0,0,0.69)] rounded-3xl leading-7 flex align-middle justify-center'>Book now </div>
    </div>
  )
}

export default Nav
