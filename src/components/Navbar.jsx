import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import navImage from '../assets/images/Nav.image.webp'

function NavScrollExample() {

  
  return (
    <Navbar expand="xxl" className=" bg-black p-5 pb-1 pt-1 text-white ">
      <Container className='d-flex '>
        <Navbar.Brand href="#" className='mx-5 '>
          <img src={navImage} alt="" width={'30%'} />
        </Navbar.Brand>
        <Navbar.Toggle className='bg-white' aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="mx-4 my-2 my-lg-2 "
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link href="#action1" className='text-white fw-semibold'>Home</Nav.Link>
            <Nav.Link href="#action2" className='text-white fw-semibold'>About Us</Nav.Link>
            <Nav.Link href="#" className='text-white fw-semibold'>
              Publication
            </Nav.Link>
          </Nav>
          <div className='d-flex gap-4'>
            <Button variant="outline-success" className='border-light text-white rounded-5'> Get a Franchise</Button>
            <Button variant="outline-success" className='bg-danger text-white border-danger rounded-5  '> Order Online</Button>
          </div>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavScrollExample;