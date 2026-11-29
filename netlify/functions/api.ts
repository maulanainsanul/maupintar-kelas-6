import serverless from 'serverless-http';
import { createApp } from '../../server/app';

const app = createApp();
const serverlessHandler = serverless(app);

export const handler = async (event: Record<string, any>, context: Record<string, any>) => {
  // Normalize Netlify function path prefix so Express routes (/api/*) always match
  const rawPath = typeof event.path === 'string' ? event.path : '';
  const normalizedEvent = rawPath.startsWith('/.netlify/functions/api')
    ? {
        ...event,
        path: `/api${rawPath.slice('/.netlify/functions/api'.length)}` || '/api',
      }
    : event;

  return serverlessHandler(normalizedEvent as any, context as any);
};
