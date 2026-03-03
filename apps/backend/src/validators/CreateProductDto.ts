import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsIn,
  MaxLength,
  Matches,
} from "class-validator";

export class CreateProductDto {
  @IsString({ message: "name must be a string" })
  @IsNotEmpty({ message: "name is required" })
  @MaxLength(300, { message: "name must be at most 300 characters" })
  name!: string;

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
