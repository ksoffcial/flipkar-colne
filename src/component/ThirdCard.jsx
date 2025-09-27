import React from 'react'


const ThirdCard = ({ image }) => {
    return (
        <div className='mt-4 px-4'>
            <div>
                <div className='grid grid-cols-3 gap-4'>
                    {
                        image.map(img => (
                            <img src={img} alt="" />
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default ThirdCard