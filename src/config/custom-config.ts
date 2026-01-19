import { registerAs } from '@nestjs/config';

export const apiConfig = registerAs('api', () => ({
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
}));

export const authConfig = registerAs('auth', () => ({
  jwtPrivateKey: process.env.JWT_PRIVATE_KEY,
  jwtPublicKey: process.env.JWT_PUBLIC_KEY,
  jwtExpiresIn: process.env.JWT_EXPIRATION,
  jwtRefreshPrivateKey: process.env.JWT_REFRESH_PRIVATE_KEY,
  jwtRefreshPublicKey: process.env.JWT_REFRESH_PUBLIC_KEY,
  jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRATION,
}));
