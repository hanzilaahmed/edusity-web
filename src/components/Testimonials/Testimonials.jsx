import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'

const Testimonials = () => {


    const slider = useRef();
        let tx = 0;

    const slideForward = () =>{
        if(tx > -50){
            tx -= 25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;
    }

    const slideBackward = () =>{
        if(tx < 0){
            tx += 25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;
    }

    return (
        <div className='testimonials'>
            <img src={next_icon} alt="" className='next-button' onClick={slideForward}/>
            <img src={back_icon} alt="" className='back-button' onClick={slideBackward} />
            <div className="slider">
                <ul ref={slider}>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_1} alt="" />
                                <div>
                                    <h3>
                                        william Jackson
                                    </h3>
                                    <span>Edusity , USA</span>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, ullam cupiditate laudantium inventore voluptate eos architecto quisquam corrupti. Sint ipsam magni mollitia neque eius commodi pariatur quasi! Non, nesciunt aliquid.</p>
                        </div>
                    </li>

                   
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_2} alt="" />
                                <div>
                                    <h3>
                                        william Jackson
                                    </h3>
                                    <span>Edusity , USA</span>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, ullam cupiditate laudantium inventore voluptate eos architecto quisquam corrupti. Sint ipsam magni mollitia neque eius commodi pariatur quasi! Non, nesciunt aliquid.</p>
                        </div>
                    </li>

                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_3} alt="" />
                                <div>
                                    <h3>
                                        william Jackson
                                    </h3>
                                    <span>Edusity , USA</span>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, ullam cupiditate laudantium inventore voluptate eos architecto quisquam corrupti. Sint ipsam magni mollitia neque eius commodi pariatur quasi! Non, nesciunt aliquid.</p>
                        </div>
                    </li>

                     <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_4} alt="" />
                                <div>
                                    <h3>
                                        william Jackson
                                    </h3>
                                    <span>Edusity , USA</span>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, ullam cupiditate laudantium inventore voluptate eos architecto quisquam corrupti. Sint ipsam magni mollitia neque eius commodi pariatur quasi! Non, nesciunt aliquid.</p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Testimonials
