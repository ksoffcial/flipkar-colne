import RawCard from "./RawCard"

const MainsecCard = () => {
    const data = [
        {
            image:"https://rukminim2.flixcart.com/image/420/420/xif0q/snack-savourie/o/m/9/-original-imah4u5jzqvdpswv.jpeg?q=60",
            name:"Namkeen ",
            dec:"Min. 10% Off"
        },
        {
            image:"https://rukminim2.flixcart.com/image/420/420/xif0q/short/4/l/p/xl-fhp-blk-a-grey-s-flyzen-original-imahg8zdkpyahtxm.jpeg?q=60",
            name:"Men's Shorts",
            dec:"Min. 50% Off"
        },
        {
            image:"https://rukminim2.flixcart.com/image/420/420/xif0q/cargo/9/u/m/26-p-jogger-ten-pocket-dark-green-plus91-original-imahdnzyxpcbmgzf.jpeg?q=60",
            name:"Men's Cargo",
            dec:"Min. 50% Off"
        },
        {
            image:"https://rukminim2.flixcart.com/image/420/420/xif0q/jacket/b/a/s/xxl-1-no-mt2-jkt-arrow-print-ice-blue-white-motrex-original-imahftzahe3esxdb.jpeg?q=60",
            name:"Men's Jacket",
            dec:"Min. 50% Off"
        },
    ]

    const data2 = [
        {
            image:"https://rukminim2.flixcart.com/image/420/420/xif0q/power-bank/o/2/a/-original-imahdthbvkfxrdnf.jpeg?q=60",
            name:"Mobile & Access...",
            dec:"Special Offers"    
        },
        {
            image:"https://rukminim2.flixcart.com/image/420/420/xif0q/power-bank/a/s/x/-original-imahbxeyxw3stpde.jpeg?q=60",
            name:"Power Banks",
            dec:"Min. 50% Off"    
        },
        {
            image:"https://rukminim2.flixcart.com/image/420/420/xif0q/headphone/w/9/v/soulbuds-100-hours-playtime-wireless-neckband-earphone-ucool-original-imah6n7zedfxa99p.jpeg?q=60",
            name:"Neckband",
            dec:"Special Offers"    
        },
        {
            image:"https://rukminim2.flixcart.com/image/420/420/xif0q/headphone/j/4/y/black-earbuds-with-premium-quality-sound-hectic-original-imahdmngx2vamnkg.jpeg?q=60",
            name:"True Wireless ",
            dec:"Special Offers"    
        },
    ]

    return (
        <div className='px-4 mt-4 grid gap-4 grid-cols-3'>
            <RawCard data={data} heading={"Discount for you"} />
            <RawCard data={data2} heading={"Check out  more collection"} />
            <div className='w-full h-[37.5rem] '>
                <img src="https://rukminim2.flixcart.com/www/1060/1560/promos/15/09/2023/9c056ec4-f39c-4740-938d-33e1a6c7c108.jpg?q=60" alt="" className='h-full w-full object-cover' />
            </div>
        </div>
    )
}

export default MainsecCard