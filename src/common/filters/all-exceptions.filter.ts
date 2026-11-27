import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';

/**
 * 全局异常过滤器 —— 统一错误响应格式为 { code, data: null, msg }
 */
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let code: number;
    let msg: string;

    if (exception instanceof HttpException) {
      code = exception.getStatus();
      const res = exception.getResponse();
      msg = typeof res === 'string' ? res : (res as any).message;
      if (Array.isArray(msg)) {
        msg = msg.join('; ');
      }
    } else {
      code = HttpStatus.INTERNAL_SERVER_ERROR;
      msg = '服务器内部错误';
      this.logger.error('未捕获异常', exception instanceof Error ? exception.stack : exception);
    }

    response.status(code).json({
      code,
      data: null,
      msg,
    });
  }
}
