import { Router } from 'express'
import { authRouter } from './auth.routes.js'
import { userRouter } from './user.routes.js'
import { taskRouter } from './task.routes.js'
import { notificationRouter } from './notification.routes.js'
import { requireDatabase } from '../middlewares/requireDatabase.js'
import { env } from '../config/env.js'

export const apiRouter = Router()

apiRouter.get('/health', function (req, res) {
  return res.json({
    success: true,
    data: {
      status: 'ok',
      uptime: process.uptime(),
      database: env.db.enabled ? 'enabled' : 'disabled'
    }
  })
})

apiRouter.use('/auth', requireDatabase, authRouter)
apiRouter.use('/users', requireDatabase, userRouter)
apiRouter.use('/tasks', requireDatabase, taskRouter)
apiRouter.use('/notifications', requireDatabase, notificationRouter)
