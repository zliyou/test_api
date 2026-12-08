import { Exclude, Expose, Type } from 'class-transformer';
import { FormatDate } from '../../common/decorators/format-date.decorator.js';
import { PostEntity } from '../../post/entities/post.entity.js';

export class UserEntity {
  @Expose()
  id: number;

  @Expose()
  name: string;

  @Expose()
  describe: string;

  @Expose()
  email: string;

  @Expose()
  avatar: string;

  @Expose()
  @FormatDate('datetime')
  createAt: Date;

  @Expose({ groups: ['detail'] })
  @FormatDate('datetime')
  updatedAt: Date;

  @Expose()
  posts: Array<PostEntity>
  
  status: 1 | 0
  password: string
}

export class UserEntityResponse {
  @Expose()
  @Type(() => UserEntity)
  list: UserEntity

  @Expose()
  total: number
}