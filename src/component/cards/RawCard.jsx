import React from 'react'

const RawCard = ({data,heading}) => {
    return (
        <div>
            <div className='bg-white px-4 py-6'>
                <div className='flex justify-between items-center mb-6'>
                    <h2 className='text-[1.5rem] font-semibold'>{heading} </h2>
                    <span className='bg-blue-500 size-6 rounded-full text-white flex justify-center items-center'>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                        </svg>
                    </span>

                </div>
                <div className='grid grid-cols-2 gap-2'>
                    {
                        data.map(info => (
                            <div className='border border-gray-300 rounded-xl px-4 py-4'>
                                <img src={info.image} alt="" className='h-36 m-auto mb-3'/>
                                <h2 className='text-[1.1rem] font-normal'>{info.name}</h2>
                                <h2 className='text-[#108934] font-semibold text-xl'>{info.dec}</h2>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default RawCard