import { useState, useEffect } from 'react'
import { Container, Table, Button, Alert, Card, Badge } from 'react-bootstrap'
import api from '../services/api'
import { useAuth } from '../contexts/AuthContext'

const Jobs = () => {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { user } = useAuth()

  useEffect(() => {
    fetchJobs()
  }, [])

  const fetchJobs = async () => {
    try {
      // O endpoint de jobs requer um parâmetro 'role' para filtrar
      const role = user.isFreelancer ? 'freelancer' : 'client'
      const response = await api.get(`/jobs?role=${role}`)
      setJobs(response.data)
    } catch (error) {
      setError('Erro ao buscar jobs.')
      console.error('Erro ao buscar jobs:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCompleteJob = async (jobId) => {
    try {
      await api.post(`/jobs/${jobId}/complete`)
      // Recarregar a lista após completar
      fetchJobs()
      alert('Job marcado como concluído!')
    } catch (error) {
      setError(error.response?.data?.error || 'Erro ao completar job.')
    }
  }

  const getStatusBadge = (status) => {
    const variants = {
      started: 'warning',
      completed: 'success',
      cancelled: 'danger'
    }
    return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>
  }

  if (loading) return <div className="text-center my-5">Carregando...</div>

  return (
    <Container className="my-4">
      <h1 className="mb-4">Meus Jobs</h1>
      
      {error && <Alert variant="danger">{error}</Alert>}
      
      {jobs.length === 0 ? (
        <Card>
          <Card.Body className="text-center">
            <h5>Nenhum job encontrado</h5>
            <p>Você ainda não tem jobs {user.isFreelancer ? 'como freelancer' : 'como cliente'}.</p>
          </Card.Body>
        </Card>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Título</th>
              <th>Status</th>
              <th>Valor</th>
              <th>{user.isFreelancer ? 'Cliente' : 'Freelancer'}</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map(job => (
              <tr key={job.id}>
                <td>{job.gig?.title || 'Título não disponível'}</td>
                <td>{getStatusBadge(job.status)}</td>
                <td>R$ {job.proposal?.amount || 'N/A'}</td>
                <td>
                  {user.isFreelancer 
                    ? job.gig?.creator?.name || 'Cliente' 
                    : job.proposal?.freelancer?.name || 'Freelancer'
                  }
                </td>
                <td>
                  {job.status === 'started' && (
                    <Button 
                      variant="success" 
                      size="sm"
                      onClick={() => handleCompleteJob(job.id)}
                    >
                      Concluir
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  )
}

export default Jobs