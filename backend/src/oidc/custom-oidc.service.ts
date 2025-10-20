import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import * as crypto from "crypto";

@Injectable()
export class CustomOidcService {
  private users = new Map();
  private clients = new Map();

  constructor(
    private configService: ConfigService,
    private jwtService: JwtService
  ) {
    this.initializeClients();
    this.initializeUsers();
  }

  private initializeClients() {
    this.clients.set("nasia-frontend", {
      client_id: "nasia-frontend",
      client_secret: "your-client-secret",
      redirect_uris: ["http://localhost:5174"],
      response_types: ["code", "id_token"],
      grant_types: ["authorization_code", "refresh_token", "password"],
    });
  }

  private initializeUsers() {
    this.users.set("testuser", {
      sub: "testuser",
      email: "testuser@example.com",
      email_verified: true,
      name: "Test User",
      given_name: "Test",
      family_name: "User",
      preferred_username: "testuser",
      password: "test123",
    });
  }

  // OIDC Discovery endpoint
  getDiscoveryDocument() {
    const issuer =
      this.configService.get<string>("OIDC_ISSUER") || "http://localhost:3000";

    return {
      issuer,
      authorization_endpoint: `${issuer}/oidc/authorize`,
      token_endpoint: `${issuer}/oidc/token`,
      userinfo_endpoint: `${issuer}/oidc/userinfo`,
      jwks_uri: `${issuer}/oidc/jwks`,
      scopes_supported: ["openid", "profile", "email"],
      response_types_supported: ["code", "id_token", "code id_token"],
      grant_types_supported: [
        "authorization_code",
        "refresh_token",
        "password",
      ],
      subject_types_supported: ["public"],
      id_token_signing_alg_values_supported: ["RS256"],
      claims_supported: [
        "sub",
        "aud",
        "exp",
        "iat",
        "iss",
        "email",
        "email_verified",
        "name",
        "given_name",
        "family_name",
        "preferred_username",
      ],
    };
  }

  // Generate JWKS (JSON Web Key Set)
  getJwks() {
    // In production, you'd generate proper RSA keys
    return {
      keys: [
        {
          kty: "RSA",
          kid: "default",
          use: "sig",
          alg: "RS256",
          n: "your-public-key-n",
          e: "AQAB",
        },
      ],
    };
  }

  // Password Grant (Resource Owner Password Credentials)
  async passwordGrant(username: string, password: string, clientId: string) {
    const user = this.users.get(username);
    const client = this.clients.get(clientId);

    if (!user || !client) {
      throw new Error("Invalid credentials");
    }

    if (user.password !== password) {
      throw new Error("Invalid credentials");
    }

    // Generate tokens
    const accessToken = this.generateAccessToken(user, clientId);
    const idToken = this.generateIdToken(user, clientId);

    return {
      access_token: accessToken,
      token_type: "Bearer",
      expires_in: 3600,
      id_token: idToken,
      scope: "openid profile email",
    };
  }

  // Get user info
  async getUserInfo(accessToken: string) {
    try {
      const payload = this.jwtService.verify(accessToken);
      const user = this.users.get(payload.sub);

      if (!user) {
        throw new Error("User not found");
      }

      return {
        sub: user.sub,
        email: user.email,
        email_verified: user.email_verified,
        name: user.name,
        given_name: user.given_name,
        family_name: user.family_name,
        preferred_username: user.preferred_username,
      };
    } catch (error) {
      throw new Error("Invalid token");
    }
  }

  // Register new user
  async registerUser(userData: {
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    password: string;
  }) {
    if (this.users.has(userData.username)) {
      throw new Error("User already exists");
    }

    const user = {
      sub: userData.username,
      email: userData.email,
      email_verified: true,
      name: `${userData.firstName} ${userData.lastName}`,
      given_name: userData.firstName,
      family_name: userData.lastName,
      preferred_username: userData.username,
      password: userData.password,
    };

    this.users.set(userData.username, user);

    return {
      success: true,
      message: "User created successfully",
      userId: userData.username,
    };
  }

  private generateAccessToken(user: any, clientId: string) {
    const payload = {
      sub: user.sub,
      aud: clientId,
      iss:
        this.configService.get<string>("OIDC_ISSUER") ||
        "http://localhost:3000",
      iat: Math.floor(Date.now() / 1000),
      scope: "openid profile email",
    };

    return this.jwtService.sign(payload);
  }

  private generateIdToken(user: any, clientId: string) {
    const now = Math.floor(Date.now() / 1000);
    const payload = {
      sub: user.sub,
      aud: clientId,
      iss:
        this.configService.get<string>("OIDC_ISSUER") ||
        "http://localhost:3000",
      iat: now,
      email: user.email,
      email_verified: user.email_verified,
      name: user.name,
      given_name: user.given_name,
      family_name: user.family_name,
      preferred_username: user.preferred_username,
    };

    return this.jwtService.sign(payload);
  }
}
