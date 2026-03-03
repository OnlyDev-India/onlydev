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
import * as StatisticsService from "../services/StatisticsService";
import * as StoreService from "../services/StoreService";
import {
  CreateStoreDto,
  UpdateStoreDto,
  CreateProductDto,
} from "../validators";

@JsonController("/stores")
export class StoresController {
  @Get()
  async list(
    @QueryParam("type") type?: string,
    @QueryParam("page") page?: number,
    @QueryParam("limit") limit?: number,
    @Req() req?: Request
  ) {
    return StoreService.listStores({ type, page, limit }, req?.headers);
  }

  @Get("/:id")
  async get(@Param("id") id: string, @Req() req: Request) {
    return StoreService.getStoreOrThrow(id, true, req.headers);
  }

  @Post()
  @Authorized()
  async create(
    @Body({ validate: true }) body: CreateStoreDto,
    @Req() req: Request
  ) {
    return StoreService.createStore(body, req.headers as IncomingHttpHeaders);
  }

  @Patch("/:id")
  @Authorized()
  async update(
    @Param("id") id: string,
    @Body({ validate: true }) body: UpdateStoreDto,
    @Req() req: Request
  ) {
    return StoreService.updateStore(id, body, req.headers as IncomingHttpHeaders);
  }

  @Delete("/:id")
  @Authorized()
  async delete(@Param("id") id: string, @Req() req: Request) {
    await StoreService.deleteStore(id, req.headers as IncomingHttpHeaders);
    return { ok: true };
  }

  @Get("/:id/products")
  async listProducts(
    @Param("id") id: string,
    @QueryParam("search") search?: string,
    @QueryParam("page") page?: number,
    @QueryParam("limit") limit?: number,
    @Req() req?: Request
  ) {
    return StoreService.listProductsInStore(id, search, page, limit, req?.headers);
  }

  @Post("/:id/products")
  @Authorized()
  async createProduct(
    @Param("id") id: string,
    @Body({ validate: true }) body: CreateProductDto,
    @Req() req: Request
  ) {
    return ProductService.createProduct(id, body, req.headers as IncomingHttpHeaders);
  }

  @Get("/:id/stats")
  @Authorized()
  async getStats(@Param("id") id: string, @Req() req: Request) {
    return StatisticsService.getStats(id, req.headers as IncomingHttpHeaders);
  }

  @Post("/:id/stats/refresh")
  @Authorized()
  async refreshStats(@Param("id") id: string, @Req() req: Request) {
    return StatisticsService.refreshStats(id, req.headers as IncomingHttpHeaders);
  }
}
