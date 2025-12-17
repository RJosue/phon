import { OAuth2Client } from 'google-auth-library';

export class GoogleClient {
  protected client: OAuth2Client;
  constructor(clientId: string, clientSecret: string, redirectURI: string) {
    console.log({
      client_id: clientId,
      client_secret: clientSecret,
      redirectUri: redirectURI,
    });
    this.client = new OAuth2Client({
      clientId: clientId,
      clientSecret: clientSecret,
      redirectUri: redirectURI,
    });
  }
}
