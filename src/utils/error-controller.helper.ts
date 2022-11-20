import { HttpException, HttpStatus } from '@nestjs/common';

export class ErrorControllerHelper {
  static createWithMessage(message) {
    throw new HttpException(
      {
        status: HttpStatus.BAD_REQUEST,
        error: {
          message,
        },
      },
      HttpStatus.BAD_REQUEST,
    );
  }
}
