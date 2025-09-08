import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Container, Card, Button, Form, Alert, Row, Col, Badge } from 'react-bootstrap'
import api from '../services/api'
import { useAuth } from '../contexts/AuthContext'

const GigDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [gig, setGig] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [proposalText, setProposalText] = useState('')
  const [proposalAmount, setProposalAmount] = useState('')
  const [sendingProposal, setSendingProposal] = useState(false)
  const [showProposalForm, setShowProposalForm] = useState(false)

  useEffect(() => {
    fetchGig()
  }, [id])

  const fetchGig = async () => {
    try {
      const response = await api.get(`/gigs/${id}`)
      setGig(response.data)
    } catch (error) {
      setError('Erro ao carregar serviço.')
    } finally {
      setLoading(false)
    }
  }

  const handleSendProposal = async (e) => {
    e.preventDefault()
    setSendingProposal(true)
    setError('')

    try {
      await api.post(`/gigs/${id}/proposals`, {
        message: proposalText,
        amount: parseFloat(proposalAmount)
      })
      setShowProposalForm(false)
      setProposalText('')
      setProposalAmount('')
      alert('Proposta enviada com sucesso!')
    } catch (error) {
      setError(error.response?.data?.error || 'Erro ao enviar proposta.')
    } finally {
      setSendingProposal(false)
    }
  }

  if (loading) return <div className="text-center my-5">Carregando...</div>
  if (!gig) return <div className="text-center my-5">Serviço não encontrado.</div>

  return (
    <Container className="my-4">
      <Button variant="secondary" onClick={() => navigate('/gigs')} className="mb-3">
        ← Voltar para Serviços
      </Button>

      <Card>
        <Card.Body>
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <Card.Title>{gig.title}</Card.Title>
              <Badge bg={gig.status === 'open' ? 'success' : 'secondary'} className="mb-2">
                {gig.status === 'open' ? 'Aberto' : 'Fechado'}
              </Badge>
            </div>
            <div className="text-muted">
              <small>Publicado em: {new Date(gig.createdAt).toLocaleDateString()}</small>
            </div>
          </div>
          
          <Card.Text className="mt-3">{gig.description}</Card.Text>
          
          <Row className="mt-4">
            <Col md={6}>
              <Card.Text>
                <strong>Categoria:</strong> {gig.category}
              </Card.Text>
              <Card.Text>
                <strong>Localização:</strong> {gig.locationCity}
              </Card.Text>
            </Col>
            <Col md={6}>
              <Card.Text>
                <strong>Orçamento:</strong> R$ {gig.budgetMin} - R$ {gig.budgetMax}
              </Card.Text>
              <Card.Text>
                <strong>Criado por:</strong> {gig.creator?.name || 'Anônimo'}
              </Card.Text>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {user && user.isFreelancer && gig.status === 'open' && (
        <Card className="mt-4">
          <Card.Body>
            {!showProposalForm ? (
              <div className="text-center">
                <Button 
                  variant="primary" 
                  onClick={() => setShowProposalForm(true)}
                >
                  Enviar Proposta
                </Button>
              </div>
            ) : (
              <>
                <h4>Enviar Proposta</h4>
                {error && <Alert variant="danger">{error}</Alert>}
                <Form onSubmit={handleSendProposal}>
                  <Form.Group className="mb-3">
                    <Form.Label>Mensagem</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      value={proposalText}
                      onChange={(e) => setProposalText(e.target.value)}
                      required
                      placeholder="Explique por que você é a pessoa ideal para este serviço..."
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Valor Proposto (R$)</Form.Label>
                    <Form.Control
                      type="number"
                      step="0.01"
                      min={gig.budgetMin}
                      max={gig.budgetMax}
                      value={proposalAmount}
                      onChange={(e) => setProposalAmount(e.target.value)}
                      required
                      placeholder={`Entre R$ ${gig.budgetMin} e R$ ${gig.budgetMax}`}
                    />
                  </Form.Group>
                  <div className="d-flex gap-2">
                    <Button 
                      variant="primary" 
                      type="submit"
                      disabled={sendingProposal}
                    >
                      {sendingProposal ? 'Enviando...' : 'Enviar Proposta'}
                    </Button>
                    <Button 
                      variant="secondary" 
                      onClick={() => setShowProposalForm(false)}
                    >
                      Cancelar
                    </Button>
                  </div>
                </Form>
              </>
            )}
          </Card.Body>
        </Card>
      )}
    </Container>
  )
}

export default GigDetails