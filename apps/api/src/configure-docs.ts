import { type INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

/** Publishes the API reference at `/api/docs` and its JSON at `/api/docs-json`. */
export function configureDocs(app: INestApplication): void {
  const config = new DocumentBuilder()
    .setTitle('Andina Store API')
    .setDescription('Products, transactions, customers and deliveries of the store.')
    .setVersion('1.0')
    .build();

  SwaggerModule.setup('api/docs', app, () => SwaggerModule.createDocument(app, config));
}
