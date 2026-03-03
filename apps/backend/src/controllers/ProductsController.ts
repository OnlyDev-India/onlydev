import type { Request } from "express";
import {
  Authorized,
  Body,
  Delete,
  Get,
  JsonController,
  Param,
  Patch,
  Post,
  QueryParam,
  Req,
} from "routing-controllers";
import type { IncomingHttpHeaders } from "node:http";
import * as ProductService from "../services/ProductService";
import { UpdateProductDto, CreateProductVariantDto, UpdateProductVariantDto } from "../validators";

@JsonController("/products")
export class ProductsController {
  @Get()
  async search(
    @QueryParam("q") q?: string,
    @QueryParam("page") page?: number,
    @QueryParam("limit") limit?: number,
    @Req() req?: Request
  ) {
    return ProductService.searchProducts(q, page, limit, req?.headers);
  }

  @Get("/:id")
  async get(@Param("id") id: string, @Req() req: Request) {
    return ProductService.getProductOrThrow(id, req.headers);
  }

  @Patch("/:id")
  @Authorized()
  async update(
    @Param("id") id: string,
    @Body({ validate: true }) body: UpdateProductDto,
    @Req() req: Request
  ) {
    return ProductService.updateProduct(id, body, req.headers as IncomingHttpHeaders);
  }

  @Delete("/:id")
  @Authorized()
  async delete(@Param("id") id: string, @Req() req: Request) {
    await ProductService.deleteProduct(id, req.headers as IncomingHttpHeaders);
    return { ok: true };
  }

  @Get("/:id/variants")
  @Authorized()
  async listVariants(@Param("id") id: string, @Req() req: Request) {
    return ProductService.listProductVariants(id, req.headers as IncomingHttpHeaders);
  }

  @Post("/:id/variants")
  @Authorized()
  async createVariant(
    @Param("id") id: string,
    @Body({ validate: true }) body: CreateProductVariantDto,
    @Req() req: Request
  ) {
    return ProductService.createProductVariant(id, body, req.headers as IncomingHttpHeaders);
  }

  @Patch("/:id/variants/:variantId")
  @Authorized()
  async updateVariant(
    @Param("id") id: string,
    @Param("variantId") variantId: string,
    @Body({ validate: true }) body: UpdateProductVariantDto,
    @Req() req: Request
  ) {
    return ProductService.updateProductVariant(id, variantId, body, req.headers as IncomingHttpHeaders);
  }

  @Delete("/:id/variants/:variantId")
  @Authorized()
  async deleteVariant(
    @Param("id") id: string,
    @Param("variantId") variantId: string,
    @Req() req: Request
  ) {
    await ProductService.deleteProductVariant(id, variantId, req.headers as IncomingHttpHeaders);
    return { ok: true };
  }
}
