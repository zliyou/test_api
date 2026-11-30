import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
  ConflictException,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { Response } from 'express';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';

/**
 * 字段名映射表 - 将数据库字段名转换为友好的中文提示
 */
const FIELD_NAME_MAP: Record<string, string> = {
  email: '邮箱',
  phone: '手机号',
  username: '用户名',
  name: '名称',
  // 可以继续添加更多字段...
};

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
    } else if (exception instanceof PrismaClientKnownRequestError) {
      // Prisma 错误转换为 HTTP 异常
      const httpException = this.handlePrismaError(exception);
      code = httpException.getStatus();
      msg = httpException.message;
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

  /**
   * 获取友好的字段名称
   */
  private getFieldLabel(fieldName: string): string {
    return FIELD_NAME_MAP[fieldName] ?? fieldName;
  }

  /**
   * 将 Prisma 错误转换为 HTTP 异常
   */
  private handlePrismaError(error: PrismaClientKnownRequestError): HttpException {
    switch (error.code) {
      case 'P2002': {
        // 唯一约束冲突 - Prisma v7 结构
        const meta = error.meta as {
          modelName?: string;
          driverAdapterError?: {
            cause?: {
              constraint?: { index?: string };
            };
          };
        };
        // index 格式如 "User_email_key"，提取中间的字段名
        const indexName = meta?.driverAdapterError?.cause?.constraint?.index ?? '';
        const targetField = indexName.split('_')[1] ?? '';
        const fieldLabel = this.getFieldLabel(targetField);
        return new ConflictException(`该${fieldLabel}已存在`);
      }
      case 'P2025':
        // 记录不存在
        return new NotFoundException('记录不存在');
      case 'P2003':
        // 外键约束失败
        return new BadRequestException('关联的数据不存在');
      case 'P2014':
        // 关系约束违反
        return new BadRequestException('数据关联冲突');
      default:
        return new BadRequestException('数据库操作失败');
    }
  }
}
