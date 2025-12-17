import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { GoogleAuth } from '@repo/google-client';
import { GoogleAuthController, GoogleAuthService } from './google';

@Module({
  controllers: [GoogleAuthController],
  providers: [
    GoogleAuthService,
    {
      provide: 'GOOGLE_AUTH',
      useFactory: (configService: ConfigService) => {
        return new GoogleAuth(
          configService.get('CLIENT_ID') as string,
          configService.get('CLIENT_SECRET') as string,
          configService.get('REDIRECT_URI') as string,
        );
      },
      inject: [ConfigService],
    },
  ],
})
export class AuthModule {}
