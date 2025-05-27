import React from 'react';
import Button from '../ui/Button';
import { Bounce, Fade, Hinge, JackInTheBox, Zoom } from 'react-awesome-reveal';

const Slide = ({ content }) => {

  return (
    <div
      className="hero min-h-screen "
      style={{
        backgroundImage:
          `url(${content.bgImage})`,
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content text-neutral-content text-center pb-75 pt-20">
        <div className="w-[95%] md:w-[70%]">
          <JackInTheBox>
            <span className='py-1 px-4 rounded-[50px] bg-third text-white text-[15px] italic mb-6 inline-block'>{content.subTitle}</span>
          </JackInTheBox>
          
          <Zoom >
            <h1 className="mb-6 text-[30px] md:text-[37px] lg:text-[50px] font-bold capitalize leading-[2.5rem] md:leading-[4rem] text-white">{content.title}</h1>
          </Zoom>
          <Fade delay={1000} className="mb-8 w-[80%] text-center mx-auto text-[#bdbdbd]">
              {content.description}
          </Fade>
          <Bounce delay={500}>

          <Button btnType={"primary"} btnText={"Explore Now"}></Button>
          </Bounce>
        </div>
      </div>
    </div>
  );
};

export default Slide;