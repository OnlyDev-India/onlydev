import {
  IsString,
  IsOptional,
  IsObject,
  Matches,
  MaxLength,
  IsInt,
  Min,
} from "class-validator";
import type { Prisma } from "@prisma/client";

export class UpdateProductVariantDto {
  @IsOptional()
  @IsString({ message: "variantType must be a string" })
  @MaxLength(200, { message: "variantType must be at most 200 characters" })
  variantType?: string;

  @IsOptional()
  @IsString({ message: "sku must be a string" })
  @MaxLength(100, { message: "sku must be at most 100 characters" })
  sku?: string;

  @IsOptional()
  @IsString({ message: "price must be a string" })
  @Matches(/^\d+(\.\d{1,2})?$/, {
    message: "price must be a valid number (e.g. 9.99)",
  })
  price?: string;

  @IsOptional()
  @IsString({ message: "compareAtPrice must be a string" })
  @Matches(/^\d+(\.\d{1,2})?$/, {
    message: "compareAtPrice must be a valid number (e.g. 12.99)",
  })
  compareAtPrice?: string;

  @IsOptional()
  @IsInt({ message: "inventoryQuantity must be an integer" })
  @Min(0, { message: "inventoryQuantity must be >= 0" })
  inventoryQuantity?: number;

  @IsOptional()
  @IsObject({ message: "attributes must be an object" })
  attributes?: Prisma.InputJsonValue;
}
