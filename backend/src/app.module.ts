import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { PromptsModule } from './prompts/prompts.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [PrismaModule, PromptsModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
