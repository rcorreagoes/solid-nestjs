import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { AppModule } from './app.module.js';

const OPENAPI_PATH = 'openapi/v1.json';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  if (process.env.NODE_ENV !== 'production') {
    const config = new DocumentBuilder()
      .setTitle('SOLID API')
      .setVersion('1.0')
      .build();
    SwaggerModule.setup(
      'openapi',
      app,
      () => SwaggerModule.createDocument(app, config),
      { ui: false, raw: ['json'], jsonDocumentUrl: OPENAPI_PATH },
    );
    app.use('/scalar/v1', apiReference({ url: `/${OPENAPI_PATH}` }));
  }

  await app.listen(process.env.PORT ?? 5001);
}
await bootstrap();
