import express, { Express, Router } from 'express';
import 'reflect-metadata';
import { HealthCheckController } from '@api/features/health/health-check.controller';
import { EndpointDefinition } from './lib/api/endpoint';

const apiRouter: Router = Router();

export function registerEndpoints(
  app: Express,
  controllers: (new (...args: any[]) => Object)[]
) {
  controllers.forEach((Controller) => {
    const instance = new Controller();
    const basePathParts = Reflect.getMetadata('basePathParts', Controller);
    const controllerPath = joinPaths(basePathParts);
    const controllerRouter = Router();
    const endpoints = Reflect.getMetadata(
      'endpoints',
      Controller
    ) as EndpointDefinition[];
    for (const endpoint of endpoints) {
      // @ts-ignore
      const handler = (instance[endpoint.handlerName] as any).bind(instance);
      const endpointPath = joinPaths(endpoint.pathParts);
      const method = endpoint.method;
      (controllerRouter as any)[method.toLowerCase()](endpointPath, handler);
    }
    apiRouter.use(`/${controllerPath}`, controllerRouter);
  });

  app.use('/api', apiRouter);
}

function joinPaths(pathParts: string | string[]) {
  if (Array.isArray(pathParts)) {
    return pathParts.map((part) => part.replace(/^\/|\/$/g, '')).join('/');
  }
  return pathParts.replace(/^\/|\/$/g, '');
}

const app = express();
registerEndpoints(app, [HealthCheckController]);
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
