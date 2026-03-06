import React from 'react'
import Card from './Card'
function HomePage() {
    return (
        <div>
            <div className='flex items-center justify-center '>
                <div className=' w-[87%] bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl mt-5'>
                    <div className='flex items-center justify-center  h-110' >
                        <div className=' w-[55%] '>
                            <h1 className=' text-2xl font-bold text-white'>Elevate Your Audio Journey</h1>
                            <p className=' text-xl mt-6 p-2 leading-7'>
                                Experien sound in it's Purest 'formMorve justo Sem,Venenatis Sit Amet Tortor Id,
                                Porttitor Facilisis Metus.Ut Scelerisque MaurisViVamus Fringilla Elit Eu Felis laculis Cousus integer UllamCouper libero Vel Orci Tristique ,In Ullamcouper Est Luctus.Ligula Felis.Proin Interdum Belit Quam,Ut laculis Ipsum Tempor Nec..
                            </p>
                            <div className=' flex gap-5 mt-8'>
                                <button type="button" className=' outline-amber-50 outline-1 rounded-xl  p-1 hover:bg-blue-700 transition-all duration-700 hover:text-white hover:outline-0 hover:outline-blue-700'>Shop Now</button>
                                <button type="button" className=' outline-amber-50 outline-1 rounded-xl  p-1 hover:bg-blue-700 transition-all duration-700 hover:text-white hover:outline-0 hover:outline-blue-700'>Leaun More</button>
                            </div>
                        </div>
                        <img src="src/Page/f.png" className=' w-[42%] h-120 ' alt="" />
                    </div>
                </div>

            </div>

            <Card />
        </div>

    )
}

export default HomePage
