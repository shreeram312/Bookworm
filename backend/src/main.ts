import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  app.setGlobalPrefix('api');
  const logger = new Logger();
  await app.listen(configService.get('PORT')!);
  logger.log(`Server is running on PORT  ${configService.get('PORT')}`);
}
bootstrap();
