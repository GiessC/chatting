import { Endpoint } from '@api/lib/api/endpoint';
import { Controller } from '@api/lib/api/controller';
import { Request, Response } from 'express';

@Controller('health')
export class HealthCheckController {
  @Endpoint()
  public healthCheck(_: Request, response: Response) {
    response.status(200).json({ message: 'OK' });
  }
}
