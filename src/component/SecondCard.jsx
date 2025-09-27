import React from 'react'

const SecondCard = () => {
  const data = [
    {
      image: "https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/j/n/1/-original-imah9gtmya9qhqse.jpeg?q=60",
      name: "Realme P3x 5G",
      dec: "From₹10,999"
    },
    {
      image: "https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/y/w/k/-original-imahfvpcn3j8qwzk.jpeg?q=60",
      name: "Moto Edge 60 pro 5G",
      dec: "From₹24,999"
    },
    {
      image: "https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/l/x/1/-original-imahdv5ttyhhyhg9.jpeg?q=60",
      name: "Moto G96 5G",
      dec: "Just₹14,999"
    },
    {
      image: "https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/t/m/g/-original-imahcfwmrnwy9zgn.jpeg?q=60",
      name: "Galaxy S24 FE 5G",
      dec: "From₹14,999"
    },
    {
      image: "https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/q/l/i/-original-imahegqhjqz38uks.jpeg?q=60",
      name: "Google Pixel 9 ",
      dec: "Just₹14,999"
    },
  ]
  return (
    <div className='mt-4 px-4'>
      <div className='bg-white py-4 px-4 '>
        <h2 className=' text-2xl font-semibold'>Best Deal on smartphones</h2>
        <div className='flex justify-between items-center'>
          <div className='grid grid-cols-5 place-items-center gap-x-12 w-full'>
            {
              data.map(info => (
                <div className='text-center'>
                  <img src={info.image} alt="" className='w-32 h-40 object-contain mb-2'/>
                  <h1 className='text-black/70 text-[0.9rem]'>{info.name}</h1>
                  <h1 className='font-semibold'>{info.dec}</h1>
                </div>
              ))
            }
          </div>
          <div>
            <img src="https://rukminim2.flixcart.com/fk-p-flap/1060/1620/image/4a4db00451203351.jpeg?q=60" alt="motorala image" className='mr-4 w-60' />
          </div>
        </div>
      </div>
    </div>
  )
}

export default SecondCard