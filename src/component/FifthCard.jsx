
const FifthCard = () => {
    const data = [
        "https://rukminim2.flixcart.com/fk-p-flap/1600/660/image/0cbfc4fdf437a6c6.png?q=60",
        "https://rukminim2.flixcart.com/fk-p-flap/1600/660/image/7d0e4afcfe4a5076.png?q=60",
        "https://rukminim2.flixcart.com/fk-p-flap/1600/660/image/2a6e3938f7c561f8.png?q=60",
        "https://rukminim2.flixcart.com/fk-p-flap/1600/660/image/1da49deb54964774.jpg?q=60"
    ]
    return (
        <div className="px-4 mt-4">
            <div className="grid grid-cols-4 ">
                {
                    data.map(info => (
                        <img src={info} alt=""/>
                    ))
                }
            </div>
        </div>
    )
}

export default FifthCard