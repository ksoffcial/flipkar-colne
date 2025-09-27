
import { useEffect, useState } from "react"


const FirstCard = () => {
    const [prodData, setProdData] = useState([])
    // let url = "https://dummyjson.com/products/1";

    // useEffect(() => {
    //     const data = async () => {
    //         let response = await fetch(`https://dummyjson.com/products/1`)
    //         let rejon = await response.json()
    //         setProdData(rejon)
    //         console.log(rejon)
    //     }
    //     data()
    // },[])


    useEffect(() => {
        const fetchdata = async () => {
            let response = await fetch(`https://dummyjson.com/products/1`)
            let rejon = await response.json()
            setProdData(rejon)
        }
        fetchdata()
    }, [])
    console.log(prodData)
    return (
        <div>
            <div>
                
            </div>
        </div>
    )
}

export default FirstCard