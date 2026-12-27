import {
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  IsISO8601,
  ValidateIf,
  Max,
  Min,
} from 'class-validator';
import { ResultsPolicy } from '@prisma/client';

/**
 * PATCH /admin/quizzes/:id body.
 * When attempts exist, structure fields are locked (enforced in service).
 * Soft settings (title, description, instructions, integrity, results policy) stay editable.
 */
export class UpdateAdminQuizDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  instructions?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  duration?: number;

  @ValidateIf((_, value) => value !== undefined)
  @IsISO8601({ strict: true })
  openDate?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsISO8601({ strict: true })
  closesAt?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  passScore?: number | null;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  integrityThreshold?: number;

  @IsOptional()
  @IsEnum(ResultsPolicy)
  resultsPolicy?: ResultsPolicy;
}

export const ATTEMPT_LOCK_MESSAGE =
  'This quiz has student attempts. Duplicate the quiz to make structural changes.';
