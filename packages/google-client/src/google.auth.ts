import { OAuth2Client } from 'googleapis-common';
import { Credentials } from 'google-auth-library';
import { GoogleMissingTokenError } from './google.errors';
import { GoogleClient } from './google.client';

type GetStaticAuthenticationUrlParameters = {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  scope: string;
};

export class GoogleAuth extends GoogleClient {
  constructor(clientId: string, clientSecret: string, redirectURI: string) {
    super(clientId, clientSecret, redirectURI);
  }

  static getStaticAuthenticationURL({
    clientId,
    clientSecret,
    redirectUri,
    scope,
  }: GetStaticAuthenticationUrlParameters): string {
    const oauth2Client = new OAuth2Client({
      clientId,
      clientSecret,
      redirectUri,
    });

    const url = oauth2Client.generateAuthUrl({
      access_type: 'offline',
      prompt: 'consent',
      scope,
    });

    return url;
  }

  async processOauthCode(code: string): Promise<Credentials> {
    try {
      const { tokens } = await this.client.getToken(code);
      return tokens;
    } catch (error: any) {
      const errorMessage: string | undefined =
        typeof error.message === 'string' ? error.message : undefined;
      throw new GoogleMissingTokenError(errorMessage);
    }
  }
}
