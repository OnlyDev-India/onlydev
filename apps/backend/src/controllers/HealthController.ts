import { Get, JsonController } from "routing-controllers";

@JsonController("/health")
export class HealthController {
  @Get()
  get() {
    return { status: "ok", timestamp: new Date().toISOString() };
  }
}
