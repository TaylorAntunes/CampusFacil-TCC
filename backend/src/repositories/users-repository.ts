import type { Prisma, User } from '@prisma/client'
import type { PublicSellerProfile } from '@/utils/public-seller-profile'

export interface UsersRepository {
  findById(id: string): Promise<User | null>
  findPublicSellerById(id: string): Promise<PublicSellerProfile | null>
  findByEmail(email: string): Promise<User | null>
  create(data: Prisma.UserCreateInput): Promise<User>
}
