import React from 'react';
import Carousel from './Carousel';
import AboutTwo from '../pages/AboutTwo';
import ServicesTwo from '../pages/ServicesTwo ';
import ProcessOne from '../pages/ProcessOne';
import LetsTalk from '../pages/LetsTalk';
import CounterTwo from '../pages/CounterTwo';
import ListingTwo from '../pages/ListingTwo';
import TestimonialTwo from '../pages/TestimonialTwo';
import DownloadAppOne from '../pages/DownloadAppOne';
import FeatureOne from '../pages/FeatureOne';
import BlogTwo from '../pages/BlogTwo';
import VideoSlider from './VideoSlider';


const HeroSection = () => {
  
  return (

    <div className="th-hero-wrapper hero-1" id="hero">
              {/* <Carousel/> */}
              <VideoSlider/>
              <AboutTwo/>
              <ServicesTwo/>
              <ProcessOne></ProcessOne>
              <LetsTalk/>
              <CounterTwo/>
              <ListingTwo/>
              <TestimonialTwo/>
              <DownloadAppOne/>
              <FeatureOne/>
              <BlogTwo/>
    </div>
  );
};

export default HeroSection;
