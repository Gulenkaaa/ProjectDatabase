import type { Teacher } from '@repo/shared'
import { Router } from 'express'
import { pool } from '../..'

const router = Router()

router.get('/', async (req, res) => {
  const teachers = await pool.query<Teacher>(`
    SELECT
      t.teacher_id,
      t.first_name,
      t.last_name,
      t.email,
      f.faculty_name,
      array_agg(g.group_name ORDER BY g.group_name) AS groups
    FROM teachers t
    JOIN faculties f ON f.faculty_id = t.faculty_id
    LEFT JOIN groups g ON g.faculty_id = f.faculty_id
    GROUP BY t.teacher_id, f.faculty_name
    ORDER BY t.teacher_id;
  `)

  res.send(teachers.rows)
})

export default router
