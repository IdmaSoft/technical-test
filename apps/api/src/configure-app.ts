import { type INestApplication } from '@nestjs/common';

/** Applies the HTTP settings shared by every entry point and by the tests. */
export function configureApp(app: INestApplication): void {
  app.setGlobalPrefix('api');
}
