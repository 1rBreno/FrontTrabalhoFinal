// Todas as chamadas à "API" de vagas ficam aqui.
// Nenhum componente ou página chama fetch (ou localStorage) direto: eles usam estas funções.

const URL_VAGAS = '/api/vagas.json'

// chave onde as vagas cadastradas ficam guardadas no localStorage do navegador
const CHAVE_CADASTRADAS = 'openboard:vagas-cadastradas'

// Busca a lista de vagas do vagas.json
export async function buscarVagas() {
  const res = await fetch(URL_VAGAS)

  // res.ok é false quando o servidor responde com erro (ex.: 404)
  if (!res.ok) {
    throw new Error('Não foi possível carregar as vagas.')
  }

  return res.json()
}

// Busca uma vaga pelo id, procurando no vagas.json e nas vagas cadastradas.
// Devolve undefined quando não existe vaga com esse id.
export async function buscarVaga(id) {
  const vagas = await buscarVagas()
  const todas = [...lerVagasCadastradas(), ...vagas]

  // o id da URL chega como texto ("3"), por isso o Number()
  return todas.find((vaga) => vaga.id === Number(id))
}

// Lê as vagas cadastradas pelo formulário (RF8).
// O localStorage só guarda texto, por isso o JSON.parse.
export function lerVagasCadastradas() {
  try {
    const texto = localStorage.getItem(CHAVE_CADASTRADAS)
    return texto ? JSON.parse(texto) : []
  } catch {
    // dado corrompido ou localStorage bloqueado: segue sem as cadastradas
    return []
  }
}

// Salva uma vaga nova; a mais recente fica no começo da lista
export function salvarVaga(vaga) {
  const atualizadas = [vaga, ...lerVagasCadastradas()]
  localStorage.setItem(CHAVE_CADASTRADAS, JSON.stringify(atualizadas))
}
