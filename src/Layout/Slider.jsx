import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import './styles.css';

// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import Card from './card';

export default function App() {
  return (
<div>


        <div className='w-300 m-auto flex'>
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
            <img src="https://img.lazcdn.com/us/domino/fe4541e4-1a55-4461-9596-75f758790677_BD-1976-688.jpg_2200x2200q80.jpg_.avif" alt="" srcset="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src="https://img.lazcdn.com/us/domino/8cf40e40-d457-4787-ab21-017d89b81b23_BD-1976-688.jpg_2200x2200q80.jpg_.avif" alt="" srcset="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src="https://img.lazcdn.com/us/domino/3602bc2d-a2d4-4c9e-a63f-90eaaf09c9ed_BD-1976-688.jpg_2200x2200q80.jpg_.avif" alt="" srcset="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src="https://img.lazcdn.com/us/domino/985e09bd-673c-4ae6-ab4a-123ec660c76e_BD-1976-688.jpg_2200x2200q80.jpg_.avif" alt="" />
        </SwiperSlide>
 
      </Swiper>


      <Card/>
      
    </div>



    <img src="http://img.lazcdn.com/us/domino/489a2728-36f0-482c-9b16-e7212726418d_BD-1188-140.gif_2200x2200q80.gif_.webp" alt="" srcset="" className='m-auto mt-20' />
</div>
  );
}
