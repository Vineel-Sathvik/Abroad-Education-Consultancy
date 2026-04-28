import { FaStar } from "react-icons/fa";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, Scrollbar, A11y } from "swiper/modules";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

import './Destination.css'

const Destination = () => {
  const [destinationCard, setDestinationCard] = useState([]);
  const [userSearch,setUserSearch] = useState("")

  useEffect(() => {
    const apiUrl = "https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/19e5009c-c751-4324-a3fe-3a29d46587f2_destinationData.json";
    const getData = async () => {
      const response = await fetch(apiUrl);
      const fetchedData = await response.json();
      console.log(fetchedData);
      setDestinationCard(fetchedData);
    };
    getData();
  }, []);

  const onSearchUniversities = () =>(
    setUserSearch(event.target.value)
  )

  const searchUniversities = destinationCard.filter((eachCol)=>(
    eachCol.name.toLowerCase().includes(userSearch.toLowerCase())
  ))

  const notFound = () =>(
    <div className="not-foundk">
    <h1>Search Result Not Found !!</h1>
    </div>
  )

  return (
    <div>
    <div className="desti-nation">
      <div className="head">
        <h1>Universities</h1>
        <input type="search" value={userSearch} onChange={onSearchUniversities} placeholder="search Universities..." className="search-box" />
      </div>
        <div className="swiper">
      <Swiper 
        modules={[Navigation, Pagination, Autoplay, Scrollbar, A11y]}
        spaceBetween={-12}
        slidesPerView={4}
        navigation
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        autoplay={{ delay: 3000 }}
      >
        {(searchUniversities.length === 0) ? notFound() : searchUniversities.map((eachUni) => (
          <SwiperSlide key={eachUni.id } className="slide">
            <div className="each-card">
              <div className="card-image">
                <img src={eachUni.image} alt={eachUni.name} />
                <div className="rate-exclusive">
                  <p><FaStar style={{color:"orange"}}/> {eachUni.rating}</p>
                  <p>{eachUni.badge}</p>
                </div>
              </div>
              <h2>{eachUni.name}</h2>
              <p>{eachUni.location}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      </div>
    </div>
    </div>
  );
};

export default Destination;
