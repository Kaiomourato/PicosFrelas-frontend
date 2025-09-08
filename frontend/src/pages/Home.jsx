import { Container, Row, Col, Card, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Home = () => {
  const { user } = useAuth()

  return (
    <Container>
      {/* Hero Section */}
      <Row className="my-5 py-4 bg-light rounded">
        <Col className="text-center">
          <h1>Bem-vindo ao Picos & Frelas</h1>
          <p className="lead">Conectando freelancers a clientes reais</p>
          {!user && (
            <div className="mt-3">
              <Button as={Link} to="/register" variant="primary" size="lg" className="me-2">
                Começar Agora
              </Button>
              <Button as={Link} to="/gigs" variant="outline-primary" size="lg">
                Ver Serviços
              </Button>
            </div>
          )}
        </Col>
      </Row>

      {/* Features Section */}
      <Row className="my-5">
        <Col md={4} className="mb-4">
          <Card className="h-100 text-center">
            <Card.Body>
              <Card.Title>📋 Serviços</Card.Title>
              <Card.Text>
                Encontre serviços freelancer ou publique o seu próprio projeto. 
                Conecte-se com profissionais qualificados para seu negócio.
              </Card.Text>
              <Button as={Link} to="/gigs" variant="primary">
                Explorar Serviços
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="h-100 text-center">
            <Card.Body>
              <Card.Title>📢 Anúncios</Card.Title>
              <Card.Text>
                Confira os anúncios de vagas, eventos e oportunidades de negócio. 
                Fique por dentro das novidades do mercado.
              </Card.Text>
              <Button as={Link} to="/job-listings" variant="primary">
                Ver Anúncios
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="h-100 text-center">
            <Card.Body>
              <Card.Title>{user ? '💼 Meus Jobs' : '🚀 Comece Agora'}</Card.Title>
              <Card.Text>
                {user
                  ? 'Acompanhe seus projetos em andamento e conclua jobs com sucesso.'
                  : 'Crie uma conta gratuitamente e comece a usar nossa plataforma hoje mesmo.'
                }
              </Card.Text>
              {user ? (
                <Button as={Link} to="/jobs" variant="primary">
                  Gerenciar Jobs
                </Button>
              ) : (
                <Button as={Link} to="/register" variant="primary">
                  Criar Conta
                </Button>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Stats Section */}
      <Row className="my-5 py-4 bg-light rounded">
        <Col className="text-center">
          <h2>Por que escolher o Picos & Frelas?</h2>
          <Row className="mt-4">
            <Col md={4}>
              <h3>100+</h3>
              <p>Serviços Concluídos</p>
            </Col>
            <Col md={4}>
              <h3>50+</h3>
              <p>Freelancers Ativos</p>
            </Col>
            <Col md={4}>
              <h3>95%</h3>
              <p>Satisfação dos Clientes</p>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  )
}

export default Home