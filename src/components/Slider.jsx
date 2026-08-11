import Carousel from 'react-bootstrap/Carousel';
import firstImage from "../assets/images/first.slide.webp"
import secondImage from '../assets/images/second.side.webp'
import thirdImage from '../assets/images/third.slide.webp'
import forthImage from '../assets/images/forth.slide.webp'
import fifthImage from '../assets/images/fifth.slide.webp'

 

function UncontrolledExample() {
  return (
    <Carousel>
      <Carousel.Item>
         <img src={firstImage} alt="" width={'100%'} />  
        <Carousel.Caption>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
           <img src={secondImage} alt="" width={'100%'} />
        <Carousel.Caption>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
           <img src={thirdImage} alt="" width={'100%'} />
        <Carousel.Caption>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
         <img src={forthImage} alt="" width={'100%'} />  
        <Carousel.Caption>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
         <img src={fifthImage} alt="" width={'100%'}/>  
        <Carousel.Caption>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default UncontrolledExample;