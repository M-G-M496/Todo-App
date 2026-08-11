import Card from 'react-bootstrap/Card';
import image1 from '../assets/images/image.1.webp'
import image2 from '../assets/images/image.2.webp'
import image3 from '../assets/images/image.3.webp'
import image4 from '../assets/images/image.4.webp'

function TextExample() {
    return (

        <div className='text-center mt-4'>
            <h2 className='text-light mb-3'>Welcome to <span className='fw-bolder fs-1'>Salt'n Pepper</span><br />
                Restaurant! Our Brands</h2>
            <p className='text-light '>Please click our brands below for further information, reservations or to order online!</p>

            <div className='mt-5 row container m-auto '>
                <Card style={{ backgroundColor: "black" }} className='col-12 col-sm-12 col-md-6 col-lg-3'>
                    <Card.Body>
                        <Card.Text >
                            <img style={{ backgroundColor: "white" }}  src={image1} alt="" width={'100%'} />
                        </Card.Text>
                    </Card.Body>
                    <button className='text-light bg-black rounded-5 border-light ms-auto me-auto ' style={{  maxWidth:'100%', maxHeight:'100%' }}>Order Now</button>,
                </Card>
                 <Card style={{ backgroundColor: "black" }} className='col-12 col-sm-12 col-md-6 col-lg-3'>
                    <Card.Body>
                        <Card.Text >
                            <img style={{ backgroundColor: "white" }}  src={image2} alt="" width={'100%'} />
                        </Card.Text>
                    </Card.Body>
                    <button className='text-light bg-black rounded-5 border-light ms-auto me-auto' style={{  maxWidth:'100%', maxHeight:'100%'  }}>Order Now</button>,
                </Card>
                 <Card style={{ backgroundColor: "black" }} className='col-12 col-sm-12 col-md-6 col-lg-3'>
                    <Card.Body>
                        <Card.Text >
                            <img style={{ backgroundColor: "white" }}  src={image3} alt="" width={'100%'} />
                        </Card.Text>
                    </Card.Body>
                    <button className='text-light bg-black rounded-5 border-light ms-auto me-auto' style={{   maxWidth:'100%', maxHeight:'100%' }}>Order Now</button>,
                </Card>
                 <Card style={{ backgroundColor: "black" }} className='col-12 col-sm-12 col-md-6 col-lg-3'>
                    <Card.Body>
                        <Card.Text >
                            <img style={{ backgroundColor: "white" }}  src={image4} alt="" width={'100%'} />
                        </Card.Text>
                    </Card.Body>
                    <button className='text-light bg-black rounded-5 border-light ms-auto me-auto' style={{   maxWidth:'100%', maxHeight:'100%' }}>Order Now</button>,
                </Card>

            </div>



        </div>
    )
    //   
}

export default TextExample;