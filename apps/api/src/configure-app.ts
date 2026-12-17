import { type INestApplication } from '@nestjs/common';
import helmet from 'helmet';
import { configureDocs } from './configure-docs';
import { ApiExceptionFilter } from './shared/infrastructure/http/api-exception.filter';
import { createValidationPipe } from './shared/infrastructure/http/validation.pipe';

/** Applies the HTTP settings shared by every entry point and by the tests. */
export function configureApp(app: INestApplication): void {
  app.use(helmet());
  app.setGlobalPrefix('api');
  app.useGlobalPipes(createValidationPipe());
  app.useGlobalFilters(new ApiExceptionFilter());
  configureDocs(app);
}
