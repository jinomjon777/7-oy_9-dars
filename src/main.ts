import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import * as fs from 'fs';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Enable CORS
  app.enableCors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: false,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  // Serve uploaded files as static
  const uploadsDir = join(process.cwd(), 'uploads');
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
    fs.mkdirSync(join(uploadsDir, 'students'), { recursive: true });
    fs.mkdirSync(join(uploadsDir, 'teachers'), { recursive: true });
  }
  app.useStaticAssets(uploadsDir, { prefix: '/uploads' });

  // Global prefix
  app.setGlobalPrefix('api/v1');

  // Swagger docs
  const config = new DocumentBuilder()
    .setTitle('CRM Panel API')
    .setDescription(
      "O'quv markazi CRM tizimi uchun REST API. Swagger orqali barcha endpointlarni sinab ko'ring.",
    )
    .setVersion('1.0')
    .addTag("O'quvchilar", "O'quvchilar bilan ishlash")
    .addTag("O'qituvchilar", "O'qituvchilar bilan ishlash")
    .addTag('Guruhlar', 'Guruhlar bilan ishlash')
    .addTag("To'lovlar", "To'lovlar bilan ishlash")
    .addTag('Davomat', 'Davomat bilan ishlash')
    .addTag('Murojatlar', 'Murojatlar bilan ishlash')
    .addTag('Xisobot (Dashboard)', 'Dashboard statistikasi')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: { persistAuthorization: true },
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`\n🚀 Server ishga tushdi: http://localhost:${port}/api/v1`);
  console.log(`📚 Swagger docs: http://localhost:${port}/api/docs\n`);
}

bootstrap();
