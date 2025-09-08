import { useState, useEffect } from 'react'
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap'
import api from '../services/api'

const JobListings = () => {
  const [jobListings, setJobListings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState({
    city: '',
    query: ''
  })

  useEffect(() => {
    fetchJobListings()
  }, [])

  const fetchJobListings = async (params = {}) => {
    try {
      setError('')
      const response = await api.get('/job-listings', { params })
      setJobListings(response.data)
    } catch (error) {
      setError('Erro ao buscar anúncios.')
      console.error('Erro ao buscar anúncios:', error)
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
    fetchJobListings(filters)
  }

  const clearFilters = () => {
    setFilters({ city: '', query: '' })
    fetchJobListings()
  }

  if (loading) return <div>Carregando...</div>

  return (
    <Container>
      <h1 className="my-4">Anúncios</h1>

      {/* Filtros */}
      <Card className="mb-4">
        <Card.Body>
          <Form onSubmit={handleFilterSubmit}>
            <Row>
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Cidade</Form.Label>
                  <Form.Control
                    type="text"
                    name="city"
                    value={filters.city}
                    onChange={handleFilterChange}
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Palavra-chave</Form.Label>
                  <Form.Control
                    type="text"
                    name="query"
                    value={filters.query}
                    onChange={handleFilterChange}
                  />
                </Form.Group>
              </Col>
              <Col md={4} className="d-flex align-items-end">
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
        {jobListings.length === 0 ? (
          <Col>
            <p>Nenhum anúncio encontrado.</p>
          </Col>
        ) : (
          jobListings.map(job => (
            <Col key={job.id} md={6} className="mb-4">
              <Card>
                <Card.Body>
                  <Card.Title>{job.title}</Card.Title>
                  <Card.Text>{job.description}</Card.Text>
                  <Card.Text>
                    <strong>Tipo:</strong> {job.type}
                  </Card.Text>
                  <Card.Text>
                    <strong>Empresa:</strong> {job.company}
                  </Card.Text>
                  <Card.Text>
                    <strong>Cidade:</strong> {job.city}
                  </Card.Text>
                  <Card.Text>
                    <strong>Contato:</strong> {job.contactInfo}
                  </Card.Text>
                  <Card.Text>
                    <small className="text-muted">
                      Publicado em: {new Date(job.createdAt).toLocaleDateString()}
                    </small>
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))
        )}
      </Row>
    </Container>
  )
}

export default JobListings