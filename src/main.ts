import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const globalPrefix = 'api';
  app.setGlobalPrefix(globalPrefix, { exclude: ['u/:shortUrl'] });
  const swaggerPath = '/api';

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Auth APIs')
    .setVersion('0.1')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);

  SwaggerModule.setup(swaggerPath, app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
