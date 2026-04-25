import React from 'react'
import { Carousel } from 'antd';
import slider1 from '../../assets/images/png/slider1.png';
import slider2 from '../../assets/images/png/slider2.png';
import slider3 from '../../assets/images/png/slider3.png';

const CarouselFront = () => {
  return (
    <Carousel autoplay>
      <div>
        <h3>Cluster Lead</h3>
        <p>View and manage information related to your assigned cluster only.</p>
        <img className='img1' src={slider1} alt="slider1" />
      </div>
      <div>
        <h3>Super Admin</h3>
        <p>Full system access to manage Aapis, Rehbars, households, & referrals. View, edit, and oversee all platform data &  configurations.</p>
        <img className='img2' src={slider2} alt="slider" />
      </div>
      <div>
        <h3>Call Centre Agent</h3>
        <p>Access patient records to track follow-ups, monitor care progress, and manage referral status.</p>
        <img className='img3' src={slider3} alt="slider3" />
      </div>
    </Carousel>
  )
}

export default CarouselFront