import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';

@Global()
@Module({
  imports: [
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        return {
          privateKey: configService.get('auth.jwtPrivateKey'),
          publicKey: configService.get('auth.jwtPublicKey'),
          signOptions: {
            expiresIn: configService.get('auth.jwtExpiresIn'),
            algorithm: 'RS256',
          },
        };
      },
    }),
  ],
  exports: [JwtModule],
})
export class CustomJwtModule {}
