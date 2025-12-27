import 'reflect-metadata';
import { DataSource, DataSourceOptions } from 'typeorm';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const isProduction = process.env.NODE_ENV === 'production';
const extension = isProduction ? 'js' : 'ts';

const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'world_cup_bets',
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
  entities: [
    path.join(__dirname, `../../../modules/**/domain/entities/*.${extension}`),
  ],
  migrations: [path.join(__dirname, `./migrations/*.${extension}`)],
  subscribers: [],
};

export const AppDataSource = new DataSource(dataSourceOptions);
