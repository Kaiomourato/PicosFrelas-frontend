import { useState } from 'react'
import { Container, Card, Form, Button, Alert, Row, Col } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import { useAuth } from '../contexts/AuthContext'

const CreateGig = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    locationCity: '',
    budgetMin: '',
    budgetMax: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { user } = useAuth()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Converter os valores de orçamento para números
      const gigData = {
        ...formData,
        budgetMin: parseFloat(formData.budgetMin),
        budgetMax: parseFloat(formData.budgetMax)
      }

      await api.post('/gigs', gigData)
      alert('Serviço criado com sucesso!')
      navigate('/gigs')
    } catch (error) {
      setError(error.response?.data?.error || 'Erro ao criar serviço.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container className="my-4">
      <Card>
        <Card.Body>
          <h2 className="text-center mb-4">Criar Novo Serviço</h2>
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
                placeholder="Ex: Desenvolvedor Front-end React"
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
                placeholder="Descreva detalhadamente o serviço que você precisa..."
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Categoria</Form.Label>
              <Form.Control
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                placeholder="Ex: Desenvolvimento Web, Design, Marketing"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Cidade</Form.Label>
              <Form.Control
                type="text"
                name="locationCity"
                value={formData.locationCity}
                onChange={handleChange}
                required
                placeholder="Ex: São Paulo, Rio de Janeiro"
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Orçamento Mínimo (R$)</Form.Label>
                  <Form.Control
                    type="number"
                    step="0.01"
                    name="budgetMin"
                    value={formData.budgetMin}
                    onChange={handleChange}
                    required
                    placeholder="0.00"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Orçamento Máximo (R$)</Form.Label>
                  <Form.Control
                    type="number"
                    step="0.01"
                    name="budgetMax"
                    value={formData.budgetMax}
                    onChange={handleChange}
                    required
                    placeholder="0.00"
                  />
                </Form.Group>
              </Col>
            </Row>

            <div className="d-grid gap-2">
              <Button 
                variant="primary" 
                type="submit" 
                size="lg"
                disabled={loading}
              >
                {loading ? 'Criando...' : 'Criar Serviço'}
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default CreateGig