import { Expose } from 'class-transformer';
import { FormatDate } from '../../common/decorators/format-date.decorator.js';
import { TagEntity } from '../../tag/entities/tag.entity.js';
import { CategoryEntity } from '../../category/entities/category.entity.js';

export class PhotoTagItem {
  @Expose()
  tagId: number;

  @Expose()
  tag: TagEntity;
}

export class PhotoEntity {
  @Expose()
  id: number;

  @Expose()
  categoryId: number;

  @Expose()
  title: string;

  @Expose()
  imageUrl: string;

  @Expose()
  thumbUrl: string;

  @Expose()
  tips: string;

  @Expose()
  sort: number;

  @Expose()
  tags: PhotoTagItem[];

  @Expose()
  category: CategoryEntity;

  @Expose({ groups: ['detail'] })
  @FormatDate('datetime')
  createAt: Date;

  @Expose({ groups: ['detail'] })
  @FormatDate('datetime')
  updatedAt: Date;
}
