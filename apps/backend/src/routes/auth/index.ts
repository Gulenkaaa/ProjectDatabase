import { Router } from 'express'
import { requireAuth } from '../..'

const router = Router()

router.post('/login', async (req, res) => {
  const user = {
    type: req.body.type,
  }

  req.session.user = user

  req.session.save((err) => {
    if (err)
      return res.status(500).send({ error: 'session save failed' })
    res.send({ ok: true })
  })
})

router.use(requireAuth)

router.get('/me', (req, res) => {
  res.send(req.session.user ?? null)
})

router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid')
    res.send({ ok: true })
  })
})

export default router
