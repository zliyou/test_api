import { Expose } from 'class-transformer';
import { FormatDate } from '../../common/decorators/format-date.decorator.js';

export class CategoryEntity {
  @Expose()
  id: number;

  @Expose()
  name: string;

  @Expose()
  describe: string;

  @Expose()
  cover: string;

  @Expose()
  sort: number;

  @Expose()
  _count?: { photos: number };

  @Expose({ groups: ['detail'] })
  @FormatDate('datetime')
  createAt: Date;

  @Expose({ groups: ['detail'] })
  @FormatDate('datetime')
  updatedAt: Date;
}
