import React from 'react'
import { FaMeta,FaInstagram } from "react-icons/fa6";
import { BsTwitterX } from "react-icons/bs";
import { CiUser } from "react-icons/ci";
import { MdAddShoppingCart } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
const Header = () => {
  return (
    <header>
        <div className='w-full  '>
            <div className='flex flex-col md:flex-row items-center justify-between px-4  py-2 tex-sm bg-red-500'>
                <div className='flex text-white gap-3'>
            <FaMeta/>
            <FaInstagram />
            <BsTwitterX />
                </div>
                <p className='text-center'>We ship worldwide-Fast and reliable shipping!</p>
                <div>+1(123)567-890</div>
            </div>
            <div className='bg-white flex items-center justify-between px-5 md:py-6 py-3'>
                <h3 className='font-medium'>Shop</h3>
                <div className='hidden md:flex items-center gap-4 text-sm'>
                    <h4>MEN</h4>
                    <h4>WOMEN</h4>
                    <h4>TOP WEAR</h4>
                    <h4>BOTTOM WEAR</h4>
                </div>
                <div className='flex text-xl gap-2'>
                    <CiUser />
                    <MdAddShoppingCart />
                    <CiSearch />
                </div>
            </div>
        </div>
       
    </header>
  )
}

export default Header