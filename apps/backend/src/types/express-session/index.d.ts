import type { User } from '@repo/shared'
import 'express-session'

declare module 'express-session' {
  interface SessionData {
    user: User
  }
}
