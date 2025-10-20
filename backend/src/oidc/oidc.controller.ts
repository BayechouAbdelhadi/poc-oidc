import {
  Controller,
  Get,
  Post,
  Req,
  Res,
  Body,
  HttpException,
  HttpStatus,
  Query,
} from "@nestjs/common";
import { Request, Response } from "express";
import { CustomOidcService } from "./custom-oidc.service";

@Controller("oidc")
export class OidcController {
  constructor(private customOidcService: CustomOidcService) {}

  // OIDC Discovery endpoint
  @Get(".well-known/openid_configuration")
  getDiscoveryDocument() {
    return this.customOidcService.getDiscoveryDocument();
  }

  // JWKS endpoint
  @Get("jwks")
  getJwks() {
    return this.customOidcService.getJwks();
  }

  // Token endpoint
  @Post("token")
  async token(@Body() body: any) {
    try {
      const { grant_type, username, password, client_id, client_secret } = body;

      if (grant_type === "password") {
        return await this.customOidcService.passwordGrant(
          username,
          password,
          client_id
        );
      }

      throw new Error("Unsupported grant type");
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.UNAUTHORIZED);
    }
  }

  // UserInfo endpoint
  @Get("userinfo")
  async userinfo(@Req() req: Request) {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        throw new Error("Missing or invalid authorization header");
      }

      const token = authHeader.substring(7);
      return await this.customOidcService.getUserInfo(token);
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.UNAUTHORIZED);
    }
  }

  // Login endpoint (simplified)
  @Post("login")
  async login(@Body() body: { username: string; password: string }) {
    try {
      const result = await this.customOidcService.passwordGrant(
        body.username,
        body.password,
        "nasia-frontend"
      );

      return {
        access_token: result.access_token,
        user: await this.customOidcService.getUserInfo(result.access_token),
      };
    } catch (error) {
      throw new HttpException("Invalid credentials", HttpStatus.UNAUTHORIZED);
    }
  }

  // Register endpoint
  @Post("register")
  async register(
    @Body()
    body: {
      username: string;
      email: string;
      firstName: string;
      lastName: string;
      password: string;
    }
  ) {
    try {
      const result = await this.customOidcService.registerUser(body);

      // Auto-login after registration
      const loginResult = await this.customOidcService.passwordGrant(
        body.username,
        body.password,
        "nasia-frontend"
      );

      return {
        ...result,
        access_token: loginResult.access_token,
        user: await this.customOidcService.getUserInfo(
          loginResult.access_token
        ),
      };
    } catch (error) {
      if (error.message.includes("already exists")) {
        throw new HttpException(error.message, HttpStatus.CONFLICT);
      }
      throw new HttpException(
        `Registration failed: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }
}
