import {
  IsString,
  IsOptional,
  IsIn,
  MaxLength,
  Matches,
} from "class-validator";

export class UpdateStoreDto {
  @IsOptional()
  @IsString({ message: "name must be a string" })
  @MaxLength(200, { message: "name must be at most 200 characters" })
  name?: string;

  @IsOptional()
  @IsString({ message: "slug must be a string" })
  @MaxLength(100, { message: "slug must be at most 100 characters" })
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: "slug must be lowercase letters, numbers, and hyphens only",
  })
  slug?: string;

  @IsOptional()
  @IsString({ message: "description must be a string" })
  @MaxLength(2000, { message: "description must be at most 2000 characters" })
  description?: string;

  @IsOptional()
  @IsString({ message: "type must be a string" })
  @MaxLength(50, { message: "type must be at most 50 characters" })
  type?: string;

  @IsOptional()
  @IsString({ message: "logo must be a string" })
  logo?: string;

  @IsOptional()
  @IsIn(["ACTIVE", "INACTIVE", "ARCHIVED"], {
    message: "status must be one of: ACTIVE, INACTIVE, ARCHIVED",
  })
  status?: "ACTIVE" | "INACTIVE" | "ARCHIVED";
}
