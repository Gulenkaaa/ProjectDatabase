// env.d.ts
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: 'development' | 'production' | 'test' // Example required variable
      PORT?: string // Example optional variable
      DB_HOST: string // Example required variable
      SESSION_SECRET: string // Example required variable
      DATABASE_URL: string // Example required variable
      REDIS_URL: string // Example required variable
      CORS_ORIGIN: string // Example required variable
    }
  }
}

// If this file has no import/export statements, it is treated as a script.
// Adding an empty export statement makes it a module, which is necessary for module augmentation to work correctly.
export {}
