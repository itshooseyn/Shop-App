import React from 'react'
import StorefrontIcon from '@mui/icons-material/Storefront';

export default function Header() {
    return (
        <div className='flex border-2  w-max mx-auto mt-10 justify-center align-middle px-10 py-6 rounded-full bg-gray-100/20'>
            <StorefrontIcon fontSize='large' />
            <h3 className='ms-6 text-2xl font-bold'>Hossein Shop</h3>
        </div>
    )
}
