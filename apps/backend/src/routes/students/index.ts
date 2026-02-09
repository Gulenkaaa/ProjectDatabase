import type { Student } from '@repo/shared'
import type { NextFunction, Request, Response } from 'express'
import { Router } from 'express'
import createHttpError from 'http-errors'
import { pool } from '../..'

const router = Router()

function requireTeacherType(req: Request, res: Response, next: NextFunction) {
  if (req.session.user?.type === 'student') {
    throw new createHttpError.Forbidden()
  }

  next()
}

router.use(requireTeacherType)

router.get('/', async (req, res) => {
  const students = await pool.query<Student>(`
    SELECT f.faculty_name, g.group_name, s.first_name, s.last_name, s.student_id
    FROM students s
    JOIN groups g ON s.group_id = g.group_id
    JOIN faculties f ON g.faculty_id = f.faculty_id
    ORDER BY s.student_id;
  `)

  res.send(students.rows)
})

export default router
