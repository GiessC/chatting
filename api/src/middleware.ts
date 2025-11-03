import express, { type Express } from 'express';
import cors from 'cors';

export function registerMiddleware(app: Express): void {
  app.use(express.json());
  app.use(cors());
}
