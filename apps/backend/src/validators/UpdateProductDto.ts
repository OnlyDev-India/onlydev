import {
  IsString,
  IsOptional,
  IsIn,
  MaxLength,
  Matches,
} from "class-validator";

export class UpdateProductDto {
  @IsOptional()
  @IsString({ message: "name must be a string" })
  @MaxLength(300, { message: "name must be at most 300 characters" })
  name?: string;

  @IsOptional()
  @IsString({ message: "description must be a string" })
  @MaxLength(5000, { message: "description must be at most 5000 characters" })
  description?: string;

  @IsOptional()
  @IsIn(["ACTIVE", "DRAFT", "ARCHIVED"], {
    message: "status must be one of: ACTIVE, DRAFT, ARCHIVED",
  })
  status?: "ACTIVE" | "DRAFT" | "ARCHIVED";
}
