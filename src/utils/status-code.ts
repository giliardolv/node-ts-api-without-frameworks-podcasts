export enum StatusCode {
  // --- 2xx: Sucesso ---
  OK = 200,
  CREATED = 201, // Criado com sucesso (ex: após um POST)
  ACCEPTED = 202, // Aceito para processamento (assíncrono)
  NO_CONTENT = 204, // Sucesso, mas sem conteúdo no corpo da resposta

  // --- 3xx: Redirecionamento ---
  MOVED_PERMANENTLY = 301,
  FOUND = 302, // Redirecionamento temporário
  NOT_MODIFIED = 304, // Cache ainda é válido

  // --- 4xx: Erro do Cliente ---
  BAD_REQUEST = 400, // Requisição inválida / erro de validação
  UNAUTHORIZED = 401, // Não autenticado (falta token/senha)
  FORBIDDEN = 403, // Autenticado, mas sem permissão de acesso
  NOT_FOUND = 404, // Recurso não encontrado
  METHOD_NOT_ALLOWED = 405, // Método HTTP não suportado por essa rota
  CONFLICT = 409, // Conflito (ex: tentar cadastrar e-mail já existente)
  UNPROCESSABLE_ENTITY = 422, // Erros de validação semântica de dados
  TOO_MANY_REQUESTS = 429, // Limite de requisições excedido (Rate Limit)

  // --- 5xx: Erro do Servidor ---
  INTERNAL_SERVER_ERROR = 500, // Erro interno genérico do servidor
  NOT_IMPLEMENTED = 501, // Recurso ainda não implementado
  BAD_GATEWAY = 502, // Resposta inválida do servidor upstream
  SERVICE_UNAVAILABLE = 503, // Servidor fora do ar ou sobrecarregado
  GATEWAY_TIMEOUT = 504, // Tempo de resposta esgotado
}
