import { Controller, Get, Query } from '@nestjs/common';
import { GoogleAuthService } from './google-auth.service';

@Controller('google-auth')
export class GoogleAuthController {
  constructor(private readonly googleAuthService: GoogleAuthService) {}

  @Get('redirect')
  async redirect(@Query('code') code: string) {
    await this.googleAuthService.oauthRedirect(code);
  }
}
