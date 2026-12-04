import { Exclude, Expose } from 'class-transformer';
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

  @Expose({ groups: ['detail'] })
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
