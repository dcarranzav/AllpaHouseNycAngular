export const environment = {
  production: false,

  // API Gateway para autenticación JWT
  apiGatewayUrl: 'https://apigateway-zebw.onrender.com/api',

  // URLs directas a los microservicios (CORS habilitado)
  catalogosServiceUrl: 'https://catalogos-service-1219.onrender.com/api',
  habitacionesServiceUrl: 'https://habitaciones-service-34r9.onrender.com',
  reservasServiceUrl: 'https://reservas-service-brwg.onrender.com',
  usuariosPagosServiceUrl: 'https://usuarios-pagos-service-d98j.onrender.com/api',

  // GraphQL endpoint para habitaciones
  habitacionesGraphqlUrl: 'https://habitaciones-service-34r9.onrender.com/graphql',

  // API del banco
  bankApiUrl: 'https://corsproxy.io/?http://mibanca.runasp.net/api',

  // Backend Django Local
  djangoUrl: 'http://localhost:8000'
};
