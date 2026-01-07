import React, { useState } from 'react'
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';

export default function Card({ price, title, category, description, image }) {

    const [showDesc, setShowDesc] = useState(false)
    return (
        <div className="shadow-2xl w-75 p-4 rounded-3xl ms-8 mt-30 hover:scale-[1.05] transition-transform flex flex-col h-100 relative overflow-hidden bg-gray-100/20">
            <div className=' h-55 flex justify-center align-middle'>
                <img src={image} alt="" className=" mx-auto h-50 " />
            </div>
            <h1 className="mt-5 font-bold text-xl line-clamp-1 text-white">{title}</h1>

            <div className="mt-auto">
                <div className="flex justify-between my-4">
                    <span className="bg-gray-400 rounded-md px-2 py-1 text-white font-extralight whitespace-nowrap"># {category}</span>
                    <span className="bg-green-300 px-2 ms-2 py-1 rounded-3xl flex items-center whitespace-nowrap">
                        {price} $
                        <LocalOfferIcon className="ms-2 w-4 h-4 text-gray-700" />
                    </span>
                </div>

                <button className="bg-blue-300/70  px-3 py-1 rounded-4xl w-full flex justify-between items-center text-white " onClick={() => setShowDesc(!showDesc)}>
                    Show more
                    <ExpandMoreIcon />
                </button>
                {
                    showDesc && (
                        <div className='absolute top-0 start-0 bg-gray-900/75 p-5 h-full rounded-3xl transition-all '>
                            <HighlightOffIcon fontSize="large" className="absolute end-5  text-white cursor-pointer" onClick={() => setShowDesc(false)} />
                            <p className='text-white line-clamp-6 font-bold mt-15'>
                                {description}
                            </p>
                            <button className="absolute bottom-10 bg-green-500 px-3 py-1 rounded-xl shadow-2xl drop-shadow-green-600 w-auto font-bold mx-auto flex items-center mt-auto">
                                Add
                                <ShoppingBagIcon className='ms-2' />
                            </button>
                        </div>

                    )
                }
            </div>
        </div>


    )
}
