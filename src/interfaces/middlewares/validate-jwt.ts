import type { FastifyReply, FastifyRequest } from 'fastify'

const publicRoutes = new Set([
  'POST-/administradores/autenticacao',
  'POST-/operadores/autenticacao',
  'POST-/despachantes/autenticacao',
])

function isPublicPath(url: string) {
  const path = url.split('?')[0] ?? url

  return path.startsWith('/docs') || path.startsWith('/metrics')
}

export async function validateJwt(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  if (isPublicPath(request.url)) return

  const route = `${request.method}-${request.routeOptions.url}`

  if (publicRoutes.has(route)) return

  try {
    await request.jwtVerify()
  } catch {
    return reply.status(401).send({ message: 'Unauthorized' })
  }
}
