import React from 'react'
import RawCard from './RawCard'

const MainCard = () => {
    const data = [
        {
            image: "https://rukminim2.flixcart.com/image/420/420/xif0q/fan/8/j/w/-original-imahfbtfaekdx6nz.jpeg?q=60",
            name: "AtomBergs Fans",
            dec: "Top Picks"
        },
        {
            image: "https://rukminim2.flixcart.com/image/420/420/xif0q/shoe/0/v/w/-original-imahan4amjmftwyb.jpeg?q=60",
            name: "RED TAPE men's..",
            dec: "Widest Range"
        },
        {
            image: "https://rukminim2.flixcart.com/image/420/420/xif0q/suitcase/g/h/u/-original-imahfsmv7qcagrk8.jpeg?q=60",
            name: "Suitcase",
            dec: "In Focus Now"
        },
        {
            image: "https://rukminim2.flixcart.com/image/420/420/xif0q/shirt/7/3/a/l-frml-st2-vebnor-original-imahcjn62yjzkg5b.jpeg?q=60",
            name: "Formal Shirts",
            dec: "Popular"
        },
    ]
    const data2 = [
        {
            image: "https://rukminim2.flixcart.com/image/420/420/xif0q/face-wash/l/7/y/-original-imah2ffuftyqrq5p.jpeg?q=60",
            name: "AtomBergs Fans",
            dec: "Top Picks"
        },
        {
            image: "https://rukminim2.flixcart.com/image/420/420/xif0q/shapewear/2/v/o/free-hlc007-sk-bk-free-qq1-vihrik-original-imahd62bekmxhd84.jpeg?q=60",
            name: "RED TAPE men's..",
            dec: "Widest Range"
        },
        {
            image: "https://rukminim2.flixcart.com/image/420/420/xif0q/cargo/0/c/o/36-8116-black-trackpant-thekhodal-original-imahezmrynzem723.jpeg?q=60",
            name: "Suitcase",
            dec: "In Focus Now"
        },
        {
            image: "https://rukminim2.flixcart.com/image/420/420/xif0q/computer/c/g/4/-original-imahgfdyf6grkw9r.jpeg?q=60",
            name: "Formal Shirts",
            dec: "Popular"
        },
    ]


    return (
        <div className='px-4 mt-4 grid gap-4 grid-cols-3'>
            <RawCard data={data} heading={"Best Quality"} />
            <RawCard data={data2} heading={"Top Slection"} />
            <div className='w-full h-[39.5rem] object-contain'>
                <img src="https://rukminim2.flixcart.com/www/1060/1560/promos/26/09/2023/6c3c5fe2-c236-4fa2-8d97-595e1e01da01.jpg?q=60" alt=""  className='h-full w-full object-cover'/>
            </div>
        </div>
    )
}

export default MainCard