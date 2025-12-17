import { Inject, Injectable } from '@nestjs/common';
import { GoogleAuth } from '@repo/google-client';
import { Credentials } from 'google-auth-library';

@Injectable()
export class GoogleAuthService {
  constructor(
    @Inject('GOOGLE_AUTH')
    private readonly googleAuth: GoogleAuth,
  ) {}

  async oauthRedirect(code: string) {
    console.log(code)
    const token: Credentials = await this.googleAuth.processOauthCode(code);
    console.log(token);
  }
}
