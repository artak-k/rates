import { plainToInstance, Type } from 'class-transformer';
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUrl,
  Validate,
  validateSync,
} from 'class-validator';
import { Environment } from 'src/enums';

export class EnvConfig {
  @IsNumber()
  @Validate((value: number) => value !== 5000 && value !== 5001)
  @Type(() => Number)
  PORT: number;

  @IsString()
  @IsNotEmpty()
  BOT_TOKEN: string;

  @IsString()
  @IsNotEmpty()
  BOT_USERNAME: string;

  @IsString()
  @IsNotEmpty()
  ADMIN_ID: string;

  @IsString()
  @IsNotEmpty()
  CHANNEL_USERNAME: string;

  @IsEnum(Environment)
  ENVIRONMENT: Environment;

  @IsString()
  @IsNotEmpty()
  TIME_ZONE: string;

  @IsUrl({ protocols: ['redis', 'rediss'], require_tld: false })
  REDIS_URL: string;

  @IsString()
  @IsNotEmpty()
  ARDSHINBANK_API_URL: string;

  @IsString()
  @IsNotEmpty()
  FASTBANK_API_URL: string;

  @IsString()
  @IsNotEmpty()
  CONVERSEBANK_API_URL: string;

  @IsString()
  @IsNotEmpty()
  INECOBANK_API_URL: string;

  @IsString()
  @IsNotEmpty()
  ARMSWISSBANK_API_URL: string;
}

export function validateEnv(config: Record<string, unknown>) {
  const validatedConfig = plainToInstance(EnvConfig, config);
  const errors = validateSync(validatedConfig, { whitelist: true });

  if (errors.length > 0) {
    throw new Error(errors.toString());
  }

  return validatedConfig;
}
