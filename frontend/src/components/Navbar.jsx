import { Navbar, Nav, Container, Button, Dropdown } from 'react-bootstrap'
import { useAuth } from '../contexts/AuthContext'
import { Link } from 'react-router-dom'

const NavigationBar = () => {
  const { user, logout } = useAuth()

  return (
    <Navbar bg="light" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/">Picos & Frelas</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/gigs">Serviços</Nav.Link>
            <Nav.Link as={Link} to="/job-listings">Anúncios</Nav.Link>
            {user && (
              <Nav.Link as={Link} to="/jobs">Meus Jobs</Nav.Link>
            )}
          </Nav>
          <Nav>
            {user ? (
              <>
                {user.isAdmin && (
                  <Dropdown className="me-2">
                    <Dropdown.Toggle variant="outline-primary" id="dropdown-admin">
                      Admin
                    </Dropdown.Toggle>
                    <Dropdown.Menu>
                      <Dropdown.Item as={Link} to="/create-job-listing">
                        Criar Anúncio
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                )}
                <Navbar.Text className="me-2">
                  Olá, {user.email}
                </Navbar.Text>
                <Button variant="outline-secondary" onClick={logout}>
                  Sair
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline-primary" as={Link} to="/login" className="me-2">
                  Entrar
                </Button>
                <Button variant="primary" as={Link} to="/register">
                  Registrar
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default NavigationBar