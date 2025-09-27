import React from 'react'

const FourthCard = ({data,tittle}) => {

   
    return (
        <div className='mt-4 px-4'>
            <div className='bg-white py-4 px-6'>
                <h2 className='mb-8 text-2xl font-semibold'>{tittle}</h2>
                <div className='flex gap-x-12 bg-white'>
                    {
                        data.map(info => (
                            <div className='flex-1 text-center'>
                                <img src={info.image} alt="" className='h-36 w-40 object-contain mb-3'/>
                                <h2 className='text-[1rem] text-black/70'>{info.dec}</h2>
                                <h2 className='font-semibold'>{info.price}</h2>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default FourthCard