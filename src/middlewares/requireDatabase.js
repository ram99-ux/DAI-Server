import { env } from '../config/env.js'
import { ApiError } from '../utils/ApiError.js'

export function requireDatabase(req, res, next) {
  if (!env.db.enabled) {
    return next(
      ApiError.serviceUnavailable('Database is not configured on this deployment (DB_ENABLED=false)')
    )
  }

  return next()
}
