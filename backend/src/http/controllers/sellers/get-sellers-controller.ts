import { serializePublicSeller } from '@/utils/public-seller-profile'
import { FastifyRequest, FastifyReply } from 'fastify'
import { PrismaUsersRepository } from '../../../repositories/prisma/prisma-users-repository'

export async function getSellersController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const usersRepository = new PrismaUsersRepository()
  const sellers = await usersRepository.findAllSellers()
  return reply.status(200).send({ sellers: sellers.map(serializePublicSeller) })
}
