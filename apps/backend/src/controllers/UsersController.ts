import type { IncomingHttpHeaders } from "node:http";
import type { Request } from "express";
import { Authorized, createParamDecorator, Get, JsonController, Req } from "routing-controllers";
import * as StoreService from "../services/StoreService";
import { UnauthorizedError } from "../utils/errors";

export function CurrentSession() {
  return createParamDecorator({
    value: (action) => action.request.session,
  });
}

@JsonController("/users")
export class UsersController {
  @Get("/me")
  @Authorized()
  me(
    @CurrentSession() result: { session: Record<string, unknown>; user: Record<string, unknown> } | null | undefined
  ): { user: Record<string, unknown>; session: { expiresAt: unknown } } {
    if (!result?.user) {
      throw new UnauthorizedError();
    }
    const sessionRecord = result.session as { expiresAt?: Date };
    return {
      user: result.user,
      session: { expiresAt: sessionRecord?.expiresAt ?? null },
    };
  }

  @Get("/me/stores")
  @Authorized()
  async myStores(@Req() req: Request) {
    return StoreService.listMyStores(req.headers as IncomingHttpHeaders);
  }
}
