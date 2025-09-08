import { useState, useEffect } from 'react'
import { Container, Row, Col, Card, Button, Form, Alert } from 'react-bootstrap'
import api from '../services/api'
import { Link } from 'react-router-dom'

const Gigs = () => {
  const [gigs, setGigs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState({
    category: '',
    locationCity: '',
    minPrice: '',
    maxPrice: ''
  })

  useEffect(() => {
    fetchGigs()
  }, [])

  const fetchGigs = async (params = {}) => {
    try {
      setError('')
      const response = await api.get('/gigs', { params })
      setGigs(response.data)
    } catch (error) {
      setError('Erro ao buscar serviços.')
      console.error('Erro ao buscar gigs:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (e) => {
    const { name, value } = e.target
    setFilters(prev => ({ ...prev, [name]: value }))
  }

  const handleFilterSubmit = (e) => {
    e.preventDefault()
    // Converter minPrice e maxPrice para números, se existirem
    const params = {
      ...filters,
      minPrice: filters.minPrice ? parseFloat(filters.minPrice) : null,
      maxPrice: filters.maxPrice ? parseFloat(filters.maxPrice) : null
    }
    fetchGigs(params)
  }

  const clearFilters = () => {
    setFilters({
      category: '',
      locationCity: '',
      minPrice: '',
      maxPrice: ''
    })
    fetchGigs()
  }

  if (loading) return <div>Carregando...</div>

  return (
    <Container>
      <h1 className="my-4">Serviços Disponíveis</h1>

      {/* Filtros */}
      <Card className="mb-4">
        <Card.Body>
          <Form onSubmit={handleFilterSubmit}>
            <Row>
              <Col md={3}>
                <Form.Group>
                  <Form.Label>Categoria</Form.Label>
                  <Form.Control
                    type="text"
                    name="category"
                    value={filters.category}
                    onChange={handleFilterChange}
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group>
                  <Form.Label>Cidade</Form.Label>
                  <Form.Control
                    type="text"
                    name="locationCity"
                    value={filters.locationCity}
                    onChange={handleFilterChange}
                  />
                </Form.Group>
              </Col>
              <Col md={2}>
                <Form.Group>
                  <Form.Label>Preço Mínimo</Form.Label>
                  <Form.Control
                    type="number"
                    name="minPrice"
                    value={filters.minPrice}
                    onChange={handleFilterChange}
                  />
                </Form.Group>
              </Col>
              <Col md={2}>
                <Form.Group>
                  <Form.Label>Preço Máximo</Form.Label>
                  <Form.Control
                    type="number"
                    name="maxPrice"
                    value={filters.maxPrice}
                    onChange={handleFilterChange}
                  />
                </Form.Group>
              </Col>
              <Col md={2} className="d-flex align-items-end">
                <Button variant="primary" type="submit" className="me-2">
                  Filtrar
                </Button>
                <Button variant="secondary" onClick={clearFilters}>
                  Limpar
                </Button>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row>
        {gigs.length === 0 ? (
          <Col>
            <p>Nenhum serviço encontrado.</p>
          </Col>
        ) : (
          gigs.map(gig => (
            <Col key={gig.id} md={4} className="mb-4">
              <Card>
                <Card.Body>
                  <Card.Title>{gig.title}</Card.Title>
                  <Card.Text>{gig.description}</Card.Text>
                  <Card.Text>
                    <strong>Categoria:</strong> {gig.category}
                  </Card.Text>
                  <Card.Text>
                    <strong>Localização:</strong> {gig.locationCity}
                  </Card.Text>
                  <Card.Text>
                    <strong>Orçamento:</strong> R$ {gig.budgetMin} - R$ {gig.budgetMax}
                  </Card.Text>
                  <Card.Text>
                    <strong>Status:</strong> {gig.status}
                  </Card.Text>
                  <Button 
                    variant="primary" 
                    as={Link} 
                    to={`/gigs/${gig.id}`}
                    >Ver Detalhes
                    </Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        )}
      </Row>
    </Container>
  )
}

export default Gigs