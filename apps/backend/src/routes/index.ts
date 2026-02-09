import { Router } from 'express'
import students from './students'
import teachers from './teachers'

const router = Router()

router.use('/students', students)
router.use('/teachers', teachers)

export default router
