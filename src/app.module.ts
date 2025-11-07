import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { getDbConfig } from './config/database.config';
import { UsersModule } from './users/users.module';
import { DestinosModule } from './destinos/destinos.module';
import { ResenasModule } from './resenas/resenas.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: getDbConfig,
    }),
    UsersModule,
    DestinosModule,
    ResenasModule
  ],
})
export class AppModule { }