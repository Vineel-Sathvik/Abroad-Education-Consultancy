import Destination from "../Destination/Destination";
import Discount from "../Discount/Disscount";
import BookingForm from "../BookingForm/BookingForm"
import Footer from '../Footer/Footer'


import { FaArrowRightLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import './Home.css'

const Home = () => {    
    const navigate = useNavigate();

    const onClickNavigate = () => {
        navigate("/course");
    }

    
    
    return (
        <div className="home">
            
            <div className="banner">
                <div className="banner-text">
                <p className="offer" >Expert educational guidance. Tailored for your success.</p>
                <h1>Get Admitted to Top  <br />Universities Without<br /> Any Stress</h1>
                <p className="cons-desc">Unlock your global potential with expert guidance on university selection and visa assistance.</p>
                <button onClick={onClickNavigate}>Courses  <FaArrowRightLong style={{fontSize: '15px', marginLeft: '10px'}}/></button>
                </div>
                <div className="banner-image-container">
                    <img className="banner-image" src="https://liveducationconsultancy.com/assets/images/bannerStudent.webp" alt="" />
                </div>
            </div>
            <Discount />
            <BookingForm />
            <Footer />
        </div>    
    )
}

export default Home