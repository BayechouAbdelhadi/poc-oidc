import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'NASIA Backend is running!';
  }

  getProtected(): { message: string; timestamp: string } {
    return {
      message: 'This is a protected route accessible only with valid JWT token',
      timestamp: new Date().toISOString(),
    };
  }
}
