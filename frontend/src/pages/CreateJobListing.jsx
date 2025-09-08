import { useState } from 'react'
import { Container, Card, Form, Button, Alert, Row, Col } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import { useAuth } from '../contexts/AuthContext'

const CreateJobListing = () => {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    description: '',
    city: '',
    contactInfo: '',
    type: 'JOB'
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { user } = useAuth()

  // Verificar se o usuário é administrador
  if (!user || !user.isAdmin) {
    return (
      <Container className="my-4">
        <Alert variant="danger">Acesso negado. Somente administradores podem criar anúncios.</Alert>
      </Container>
    )
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await api.post('/job-listings', formData)
      alert('Anúncio criado com sucesso!')
      navigate('/job-listings')
    } catch (error) {
      setError(error.response?.data?.error || 'Erro ao criar anúncio.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container className="my-4">
      <Card>
        <Card.Body>
          <h2 className="text-center mb-4">Criar Novo Anúncio</h2>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Título</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="Ex: Vaga para Desenvolvedor Front-end"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Empresa</Form.Label>
              <Form.Control
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                required
                placeholder="Nome da empresa"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Descrição</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                placeholder="Descrição detalhada do anúncio..."
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Cidade</Form.Label>
                  <Form.Control
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    placeholder="Ex: São Paulo"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Tipo de Anúncio</Form.Label>
                  <Form.Select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    required
                  >
                    <option value="JOB">Vaga de Emprego</option>
                    <option value="BUSINESS">Oportunidade de Negócio</option>
                    <option value="EVENT">Evento</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Informações de Contato</Form.Label>
              <Form.Control
                type="text"
                name="contactInfo"
                value={formData.contactInfo}
                onChange={handleChange}
                required
                placeholder="Email, telefone, etc."
              />
            </Form.Group>

            <div className="d-grid gap-2">
              <Button 
                variant="primary" 
                type="submit" 
                size="lg"
                disabled={loading}
              >
                {loading ? 'Criando...' : 'Criar Anúncio'}
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default CreateJobListing