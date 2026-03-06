import React from 'react'

function Card() {
    const cards = [
        {
            id: 1,
            img: "https://i.pinimg.com/474x/1d/b8/10/1db810bc7ff9f5aa2f21fe7b35059901.jpg",
            title: "1",
            Price: "1",

        },
        {
            id: 2,
            img: "https://i.pinimg.com/736x/a7/08/b3/a708b386bb4b2245b924dbe63faccfbc.jpg",
            title: "2",
            Price: "2",
        },
        {
            id: 3,
            img: "https://i.pinimg.com/736x/8e/2a/09/8e2a097635807160306fc7d05a8b8ac0.jpg",
            title: "3",
            Price: "3",
        },
        {
            id: 4,
            img: "https://i.pinimg.com/1200x/ff/8e/00/ff8e00fb6aaae197fa1e976a1949254e.jpg",
            title: "4",
            Price: "4"
        },
        {
            id: 5,
            img: "https://i.pinimg.com/474x/1d/b8/10/1db810bc7ff9f5aa2f21fe7b35059901.jpg",
            title: "5",
            Price: "5",

        },
        {
            id: 6,
            img: "https://i.pinimg.com/736x/a7/08/b3/a708b386bb4b2245b924dbe63faccfbc.jpg",
            title: "6",
            Price: "6",
        },
        {
            id: 7,
            img: "https://i.pinimg.com/736x/8e/2a/09/8e2a097635807160306fc7d05a8b8ac0.jpg",
            title: "7",
            Price: "7",
        },
        {
            id: 8,
            img: "https://i.pinimg.com/1200x/ff/8e/00/ff8e00fb6aaae197fa1e976a1949254e.jpg",
            title: "8",
            Price: "8"
        },

    ]
    return (
        <div className='  w-full h-100 flex justify-center items-center mt-7'>
            <div className='w-[85%]  h-90 grid grid-cols-4 gap-30'>
                {cards.map((value) => (
                    <div className=' col-span-1  h-90' key={value.id}>
                        <img src={value.img} className=' w-70 h-100 rounded-xl' alt="" />
                        <div>
                            <h1>Title:{value.title}</h1>
                            <h1>Price:{value.Price}</h1>
                        </div>
                        <button type="button" className=' rounded-xl bg-blue-800 p-1 '>Buy Now</button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Card
