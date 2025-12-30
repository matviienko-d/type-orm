import { Body, Controller, Injectable, Post } from '@nestjs/common';

@Injectable()
export class AppService {
  constructor() {
    console.log('AppService service works');
  }

  getHello(): string {
    return 'Hello World!';
  }
}
