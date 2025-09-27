
const Main = () => {

    const card = [
        {
            image: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/3dbe4c89fbf0003d.png?q=100",
            name: "Minute"
        },
        {
            image: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/cd6aca4f61e8ea95.png?q=100",
            name: "Mobiles & Tablet"
        },
        {
            image: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/9c64dfa667885ca9.png?q=100",
            name: "TTV & Applicanes"
        },
        {
            image: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/4d6b13d5a0e0724a.png?q=100",
            name: "Electronics"
        },
        {
            image: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/ec2982e5564fe07c.png?q=100",
            name: "Fashion"
        },
        {
            image: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/febcb9896245caf4.png?q=100",
            name: "Home & Kitchen"
        },
        {
            image: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/3d7144345bbcf2e4.png?q=100",
            name: "Beauty  & toys"
        },
        {
            image: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/cddd92e134ba3ea9.png?q=100",
            name: "Furtinure"
        },
        {
            image: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/d9eea6cd0e7b68bb.png?q=100",
            name: "flight Bookings"
        },
        {
            image: "https://rukminim2.flixcart.com/fk-p-flap/64/64/image/2ebb95ec20eae8f1.png?q=100",
            name: "Grocery"
        },
    ]
    return (
        <div className="px-4">
            <div className=" bg-white mt-4 py-3 gap-x-5 px-6 flex  justify-center flex-wrap ">
                {
                    card.map((carddata) => (
                        <div className="flex-1">
                            <img src={carddata.image} alt="" className="m-auto"/>
                            <h3 className="font-semibold mt-2 text-center">{carddata.name}</h3>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Main