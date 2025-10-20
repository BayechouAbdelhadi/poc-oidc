import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { JwtModule } from "@nestjs/jwt";
import { OidcModule } from "./oidc/oidc.module";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: "postgres",
      host: process.env.DATABASE_HOST || "localhost",
      port: parseInt(process.env.DATABASE_PORT) || 5432,
      username: process.env.DATABASE_USERNAME || "nasia",
      password: process.env.DATABASE_PASSWORD || "nasia123",
      database: process.env.DATABASE_NAME || "nasia",
      autoLoadEntities: true,
      synchronize: true,
    }),
    JwtModule.register({
      secret:
        process.env.JWT_SECRET ||
        "your-super-secret-jwt-key-change-in-production",
      signOptions: { expiresIn: "1h" },
    }),
    OidcModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
