import type { NextFunction, Request, Response } from 'express'
import process from 'node:process'
import { createPool } from '@repo/db'
import { RedisStore } from 'connect-redis'
import cors from 'cors'
import express from 'express'
import { rateLimit } from 'express-rate-limit'
import session from 'express-session'
import pino from 'pino'
import pinoHttp from 'pino-http'
import { createClient } from 'redis'
import routes from './routes'
import authRouter from './routes/auth'
import 'dotenv/config'

const isProd = process.env.NODE_ENV === 'production'

const app = express()
const port = Number(process.env.PORT) || 3000
const logger = pino()

export const pool = createPool(process.env.DATABASE_URL)

const redisClient = createClient({
  url: process.env.REDIS_URL,
})

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session?.user)
    return res.status(401).send({ error: 'Unauthorized' })
  next()
}

async function bootstrap() {
  await redisClient.connect()

  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    ipv6Subnet: 56,
  })

  app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  }))
  app.use(express.json())
  app.use(pinoHttp())
  app.use(limiter)
  app.set('trust proxy', 1)
  app.use(session({
    store: new RedisStore({ client: redisClient }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: false,
      secure: isProd,
      sameSite: isProd ? 'none' : 'lax',
      maxAge: 1000 * 60 * 60 * 24, // 24 hours
    },
  }))
  app.use('/v1/auth', authRouter)
  app.use('/v1', requireAuth, routes)

  pool.connect(async () => {
    const response = await pool.query(`SELECT true as databaseRunning`)
    logger.info(response.rows[0])
  })

  app.listen(port, '0.0.0.0', () => {
    logger.info(`Example app listening on port ${port}`)
  })
}

bootstrap().catch((err) => {
  console.error(err)
  process.exit(1)
})
