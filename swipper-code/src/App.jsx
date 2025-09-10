
import React, { useState } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./App.css";

function App() {
  const [showHot, setShowHot] = useState(false);
  const [showCold, setShowCold] = useState(false);

  const hotDrinks = [
    { name: "قهوة سوداء", img: "", price: "50", desc: "قهوة سوداء لذيذة" },
    { name: "لاتيه", img: "", price: "70", desc: "لاتيه مع حليب مبخر" },
    { name: "كابتشينو", img: "", price: "65", desc: "كابتشينو مع رغوة" },
  ];

  const coldDrinks = [
    { name: "قهوة باردة", img: "", price: "60", desc: "قهوة باردة منعشة" },
    { name: "موهيتو", img: "", price: "80", desc: "موهيتو منعش" },
    { name: "عصير ليمون", img: "", price: "40", desc: "عصير ليمون طازج" },
  ];

  const DrinkCard = ({ drink }) => {
    return (
      <div className="drink-card">
        <img src={drink.img} alt={drink.name} />
        <h3>{drink.name}</h3>
        <p>{drink.desc}</p>
        <p>{drink.price} EGP</p>
        <div className="btn-group">
          <button>Details</button>
          <button>Buy</button>
        </div>
      </div>
    );
  };

  return (
    <div className="app-container">
      <h1 className="cafe-title">Drink Menu</h1>
      <div className="type-buttons">
        <button onClick={() => setShowHot(!showHot)}>Hot Drinks</button>
        <button onClick={() => setShowCold(!showCold)}>Cold Drinks</button>
      </div>
      {showHot && (
        <div className="section">
          <h2>Hot Drinks</h2>
          <Swiper
            modules={[Navigation, Pagination]}
            slidesPerView={2}
            spaceBetween={20}
            navigation
            pagination={{ clickable: true }}
            className="drinkSwiper"
          >
            {hotDrinks.map((drink, idx) => (
              <SwiperSlide key={idx}>
                <DrinkCard drink={drink} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
      {showCold && (
        <div className="section">
          <h2>Cold Drinks</h2>
          <Swiper
            modules={[Navigation, Pagination]}
            slidesPerView={2}
            spaceBetween={20}
            navigation
            pagination={{ clickable: true }}
            className="drinkSwiper"
          >
            {coldDrinks.map((drink, idx) => (
              <SwiperSlide key={idx}>
                <DrinkCard drink={drink} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </div>
  );
}

export default App;

