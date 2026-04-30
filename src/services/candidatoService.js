import api from '../services/api';

export async function getCandidatos() {
  const response = await api.get('/candidatos');
  return response.data;
}

export async function getCandidatoById(id) {
  const response = await api.get(`/candidatos/${id}`);
  return response.data;
}

export async function criarInscricao(dados) {
  const response = await api.post('/candidatos', dados);
  return response.data;
}
