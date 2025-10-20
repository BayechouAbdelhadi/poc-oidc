import { Controller, Get, UseGuards, Request } from "@nestjs/common";
import { AppService } from "./app.service";
import { JwtService } from "@nestjs/jwt";

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly jwtService: JwtService
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get("protected")
  getProtected(@Request() req): {
    message: string;
    timestamp: string;
    user?: any;
  } {
    // Simple JWT validation for protected route
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      try {
        const token = authHeader.substring(7);
        const user = this.jwtService.verify(token);
        return {
          ...this.appService.getProtected(),
          user: {
            sub: user.sub,
            username: user.username,
            email: user.email,
          },
        };
      } catch (error) {
        return {
          message: "Invalid token",
          timestamp: new Date().toISOString(),
        };
      }
    }
    return {
      message: "No token provided",
      timestamp: new Date().toISOString(),
    };
  }
}
