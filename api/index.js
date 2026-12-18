/**
 * Vercel Function: the whole Express API (apps/api) served as one function.
 * vercel.json rewrites every /api/* request here, and Express still sees the
 * original path, so routes stay /api/v1/... exactly as in development.
 *
 * On a regular server, apps/api/src/server.js runs the same app instead.
 */
import { createApp } from '../apps/api/src/app.js';
import { connectDatabase } from '../apps/api/src/config/database.js';

export default createApp({ ensureDatabase: connectDatabase });
