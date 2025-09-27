import { Link } from "react-router-dom"
import "./custom.css"

const Navbar = () => {
    return (
        <div className='bg-white'>
            <div className='flex items-center justify-center py-2 lg:gap-x-10'>
                <div>
                    <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkheaderlogo_exploreplus-44005d.svg" alt="" />
                </div>
                {/* search button */}

                <div className='flex px-4 gap-1 py-2 bg-purple-100 rounded-lg'>
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                        </svg>
                    </span>
                    <span>
                        <input type="text" name="name" id="name" placeholder='Search for Producuts,Brands and More' className='lg:w-112 outline-none' />
                    </span>
                </div>

                <div className='flex gap-x-12 items-center'>
                    {/* LOGIN BUTTON */}
                    <div className="relative ">
                        <Link to='/Login'  className='flex  gap-1 items-center px-2 py-1.5 rounded-lg bg-transparent loginbtn'>
                            <span>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                </svg>

                            </span>
                            <span>
                                Login
                            </span>
                            <span className='rotate'>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                                </svg>
                            </span>
                        </Link>

                        <div className="border absolute w-40 hidden temp">
                            <h3>matlabi duniya</h3>
                            <h3>matlabi duniya</h3>
                            <h3>matlabi duniya</h3>
                            <h3>matlabi duniya</h3>
                        </div>
                    </div>

                    {/* CART BUTTON */}
                    <Link to="/cart" className='flex gap-x-2'>
                        <span>
                            <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/header_cart-eed150.svg" alt="" />
                        </span>
                        <span>Cart</span>
                    </Link>
                    {/* seller button */}
                    <div className='flex gap-x-2'>
                        <span>
                            <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/Store-9eeae2.svg" alt="" />
                        </span>
                        <span>
                            Become a seller
                        </span>
                    </div>

                    <div>
                        <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/header_3verticalDots-ea7819.svg" alt="" />
                    </div>
                </div>


            </div>
        </div>
    )
}

export default Navbar