import { Pool } from 'pg'

function createPool(connectionString: string) {
  return new Pool({
    connectionString,
  })
}

export { createPool }
