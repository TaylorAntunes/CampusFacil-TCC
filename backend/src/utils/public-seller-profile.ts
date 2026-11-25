import type { Prisma } from '@prisma/client'

// Explicit allowlist: adding a private User field never exposes it publicly.
export const publicSellerSelect = {
  id: true,
  name: true,
  avatar_url: true,
  bio: true,
  location: true,
  response_time: true,
  skills: true,
  created_at: true,
} satisfies Prisma.UserSelect

export type PublicSellerProfile = Prisma.UserGetPayload<{ select: typeof publicSellerSelect }>

export function serializePublicSeller(user: PublicSellerProfile): PublicSellerProfile {
  return {
    id: user.id,
    name: user.name,
    avatar_url: user.avatar_url,
    bio: user.bio,
    location: user.location,
    response_time: user.response_time,
    skills: user.skills,
    created_at: user.created_at,
  }
}
