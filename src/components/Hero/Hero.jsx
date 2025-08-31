import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'

const Hero = () => {
  return (
    <div className='hero container'>
      <div className="hero-text">
        <h1>We Ensure better Education for a better World</h1>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Temporibus mollitia facere impedit animi minima tempora odit consequatur quod, modi, ipsa odio. Nam perspiciatis accusantium quibusdam totam dicta facere dolor sapiente?
        </p>
        <button className='button'>
          Explore More <img src={dark_arrow} alt="arrow" />
        </button>
      </div>
    </div>
  )
}

export default Hero
