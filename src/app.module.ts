import { Module } from '@nestjs/common';
import { PrometheusModule } from '@willsoto/nestjs-prometheus';
import { LoggerModule } from 'nestjs-pino';
import { AuthModule } from './apps/auth/auth.module';
import { UserModule } from './apps/users/user.module';
import { CustomConfigModule } from './config/custom-config.module';
import { CustomJwtModule } from './providers/auth/custom-jwt.module';
import { SqliteModule } from './providers/database/sqlite.module';

@Module({
  imports: [
    CustomConfigModule,
    CustomJwtModule,
    SqliteModule,
    UserModule,
    AuthModule,
    PrometheusModule.register(),
    LoggerModule.forRoot(),
  ],
})
export class AppModule {}
