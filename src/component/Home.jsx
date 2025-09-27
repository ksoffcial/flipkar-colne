import Main from './Main'
import Navbar from './Navbar'
import Cur from './Cur'
import FirstCard from './FirstCard'
import SecondCard from './SecondCard'
import ThirdCard from './ThirdCard'
import FourthCard from './FourthCard'
import FifthCard from './FifthCard'
import MainCard from './cards/MainCard'
import MainsecCard from './cards/MainsecCard'

const Home = () => {
    // this is the data of the card second image
    const image = [
        "https://rukminim2.flixcart.com/fk-p-flap/1040/560/image/6c389c7c373280bf.jpg?q=60",
        "https://rukminim2.flixcart.com/fk-p-flap/1040/560/image/f6af21bc5209c658.jpg?q=60",
        "https://rukminim2.flixcart.com/fk-p-flap/1040/560/image/34618ebb09245381.jpg?q=60"
    ];

    // Data of the fifth section 
    const image2 = [
        "https://rukminim2.flixcart.com/fk-p-flap/900/560/image/2f619613f8acc049.jpeg?q=60",
        "https://rukminim2.flixcart.com/fk-p-flap/900/560/image/48f6742d5456ea72.jpeg?q=60",
        "https://rukminim2.flixcart.com/fk-p-flap/900/560/image/be0bf03746e06b6a.jpeg?q=60"
    ];

    const image3 = [
        "https://rukminim2.flixcart.com/fk-p-flap/1040/560/image/31cf40a533662e73.jpg?q=60",
        "https://rukminim2.flixcart.com/fk-p-flap/1040/560/image/a35c30fcf100c442.jpg?q=60",
        "https://rukminim2.flixcart.com/fk-p-flap/1040/560/image/cd07da8ee9f9dbcc.jpg?q=60"
    ]

    const image4 = [
        "https://rukminim2.flixcart.com/fk-p-flap/1040/560/image/092f06e4e97c607f.jpg?q=60",
        "https://rukminim2.flixcart.com/fk-p-flap/1040/560/image/d48f68d067076a8b.jpg?q=60",
        "https://rukminim2.flixcart.com/fk-p-flap/1040/560/image/ade08a41e2c7f42a.jpg?q=60"
    ]
    // data of the forth section 
    const dataFourth = [
        {
            image: "https://rukminim2.flixcart.com/image/240/240/xif0q/television/n/j/0/-original-imahcsfhhbnpzt5z.jpeg?q=60",
            dec: "65 / 75 inch TVs",
            price: "From ₹ 30,849"
        },
        {
            image: "https://rukminim2.flixcart.com/image/240/240/xif0q/washing-machine-new/v/u/8/-original-imah86zxxxkjvyp5.jpeg?q=60",
            dec: "Trendin Deals",
            price: "Shop now!"
        },
        {
            image: "https://rukminim2.flixcart.com/image/240/240/xif0q/refrigerator-new/q/5/g/-original-imahg65j3ryrsfyt.jpeg?q=60",
            dec: "Best-selling Reftiger...",
            price: "From ₹ 9,990"
        },
        {
            image: "https://rukminim2.flixcart.com/image/240/240/xif0q/microwave-new/s/x/b/-original-imahd82ez72afreh.jpeg?q=60",
            dec: "Microwave Ovens",
            price: "From ₹ 4,990"
        },
        {
            image: "https://rukminim2.flixcart.com/image/240/240/xif0q/air-conditioner-new/d/7/f/-original-imahdr4apzpuydyq.jpeg?q=60",
            dec: "Lowest Price Ever",
            price: "From ₹ 19,990"
        },
        {
            image: "https://rukminim2.flixcart.com/image/240/240/xif0q/mixer-grinder-juicer/i/0/m/-original-imaghy69gbrjwkvz.jpeg?q=60",
            dec: "Kitchen Essential",
            price: "From ₹ 1249"
        },
    ]
    const dataFourth2 = [
        {
            image: "https://rukminim2.flixcart.com/image/240/240/xif0q/cooling-pad/z/h/d/fksbcpk17-flipkart-smartbuy-original-imagrpra6uudn8xx.jpeg?q=60",
            dec: "Cooling pads",
            price: "From ₹599"
        },
        {
            image: "https://rukminim2.flixcart.com/image/240/240/kzzw5u80/keyboard/multi-device-keyboard/o/2/d/km3322w-km3322w-keyboard-mouse-combo-anti-fade-spill-resistant-original-imagbvyatqteauf2.jpeg?q=60",
            dec: "Top Rated Keybords",
            price: "From ₹299"
        },
        {
            image: "https://rukminim2.flixcart.com/image/240/240/l3khsi80/mouse/x/r/s/toad-23-adjustable-dpi-2-4ghz-portronics-original-imagenxwgzsqub38.jpeg?q=60",
            dec: "Best selling Mouse",
            price: "From ₹249"
        },
        {
            image: "https://rukminim2.flixcart.com/image/240/240/xif0q/cases-covers/flip-cover/x/3/x/recoilcases9feblk-proelite-original-imahftgbfudtgyav.jpeg?q=60",
            dec: "Tablets Cases & Covers",
            price: "From ₹299"
        },
        {
            image: "https://rukminim2.flixcart.com/image/240/240/xif0q/smartwatch/s/d/n/-original-imahcc49mx4png6v.jpeg?q=60",
            dec: "Samsung Watch ",
            price: "From ₹ 13,990*"
        },
        {
            image: "https://rukminim2.flixcart.com/image/240/240/xif0q/smartwatch/f/5/x/-original-imah4fnggqupasyh.jpeg?q=60",
            dec: "Premimum SmartWatchs",
            price: "From ₹ 3,249"
        },
    ]

    return (
        <div>
            <div>
                <Navbar />
                <Main />
                <Cur />
                <FirstCard />
                <SecondCard />
                <ThirdCard image={image} />
                <FourthCard data={dataFourth} tittle={"Best Deal on appliances"} />
                <FifthCard />
                <ThirdCard image={image2} />
                <MainCard />
                <FourthCard data={dataFourth2} tittle={"Price Drop on Electronic"} />
                <ThirdCard image={image3} />
                <MainsecCard/>
                <ThirdCard image={image4} />
            </div>



        </div>
    )
}

export default Home