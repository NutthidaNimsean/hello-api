import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Post("order")
  orderDrink(@Body() body: { name?: string }) {
    let name = "ลูกค้า";
    if (body.name) {
      name = body.name;
    }
    return {
      reply: "สวัสดี" + name + "ได้รับข้อมูลแล้วค่ะ",
    };
  }

}
