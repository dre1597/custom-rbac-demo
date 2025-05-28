import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Logger } from 'nestjs-pino';
import { SwaggerTheme, SwaggerThemeNameEnum } from 'swagger-themes';
import { AppModule } from './app.module';
import { SequelizeExceptionFilter } from './common/exceptions/sequelize-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });
  app.useLogger(app.get(Logger));
  const config = app.get<ConfigService>(ConfigService);
  const logger = app.get(Logger);

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
    }),
  );

  app.useGlobalFilters(new SequelizeExceptionFilter());

  app.enableCors();
  const port = config.get<number>('api.port');
  const nodeEnv = config.get<string>('api.nodeEnv');

  if (nodeEnv !== 'production') {
    const config = new DocumentBuilder()
      .setTitle('Custom RBAC demo')
      .setDescription('Custom RBAC demo')
      .setVersion('0.1')
      .addBearerAuth(undefined, 'defaultBearerAuth')
      .addBearerAuth(undefined, 'refreshBearerAuth')
      .build();

    const document = SwaggerModule.createDocument(app, config);
    const theme = new SwaggerTheme();
    const options = {
      explorer: true,
      customCss: theme.getBuffer(SwaggerThemeNameEnum.DARK),
    };

    SwaggerModule.setup('api', app, document, options);
  }

  await app.listen(port, () => {
    logger.log(`Server listening at port ${port}`);
    logger.log(`Running in mode: ${nodeEnv}`);
  });
}

bootstrap();
