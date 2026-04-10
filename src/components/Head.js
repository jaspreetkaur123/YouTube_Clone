import React from 'react'
import Ham_Menu from '../assets/hamburger.png';
import Youtube_logo from '../assets/YouTube_logo.png';
import User_icon from '../assets/user-icon.png';
import { useDispatch } from 'react-redux';
import { toggleMenu } from '../utils/appSlice';

const Head = () => {

    const dispatch=useDispatch();
    const toggleMenuHandler= ()=>
    {
       dispatch(toggleMenu());
    };

return (

<div className="grid grid-flow-col  top-0 shadow-lg font-normal p-0 ">
    <div className='flex col-span-1 '>
        <img onClick={()=>toggleMenuHandler()}
        className='h-8 cursor-pointer ' src={Ham_Menu} alt="ham_menu" />

        <img className='h-8 mx-2' alt="youtube_logo" src={Youtube_logo} />
    </div>



    <div className='col-span-10 px-10'>
        <input id="type_text" className="w-1/2 p-0 border border-gray-400 mb-3 rounded-l-full" type='text' />
        <button className='border border-grey-400 rounded-r-full bg-gray-100 w-20 '>
            🔍
        </button>

    </div>

    <div>
        <img className='h-8' alt="user_icon" src={User_icon} />
    </div>
</div>

)
}

export default Head;