import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto.js';

export class UpdateUserDto extends PartialType(CreateUserDto) {
    id: number
    email?: string
    password?: string | undefined;
    code?: string | undefined;
}
