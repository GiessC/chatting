import { StatusCodes } from 'http-status-codes';

export function Endpoint(
  method: Method = 'GET',
  pathParts: string | string[] = '/',
  expectedStatus: StatusCodes = StatusCodes.OK
): MethodDecorator {
  return (target: Object, propertyKey: string | symbol) => {
    console.log(
      `Defining endpoint: [${method}] ${pathParts} -> ${String(propertyKey)}`
    );
    if (!Reflect.hasMetadata('endpoints', target.constructor)) {
      Reflect.defineMetadata('endpoints', [], target.constructor);
    }
    const endpoints = Reflect.getMetadata(
      'endpoints',
      target.constructor
    ) as EndpointDefinition[];
    endpoints.push({
      method,
      pathParts,
      handlerName: propertyKey,
      expectedStatus,
    });
    Reflect.defineMetadata('endpoints', endpoints, target.constructor);
  };
}

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface EndpointDefinition {
  pathParts: string | string[];
  method: Method;
  expectedStatus: StatusCodes;
  handlerName: string | symbol;
}
