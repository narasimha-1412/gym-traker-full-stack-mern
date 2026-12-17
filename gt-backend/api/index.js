import app from '../src/app.js'
import { connectDB } from '../src/config/db.js'
import { AppConfig } from '../src/models/AppConfig.js'

let ready = null

// Vercel serverless entry: connect once per warm instance, then hand the request to Express
export default async function handler(req, res) {
  ready ??= connectDB()
    .then(() => AppConfig.ensureDefaults())
    .catch(err => {
      ready = null
      throw err
    })
  await ready
  return app(req, res)
}
