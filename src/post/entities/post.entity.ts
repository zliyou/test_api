import { Expose } from "class-transformer";
import { FormatDate } from "../../common/decorators/format-date.decorator.js";
import { UserEntity } from "../../user/entities/user.entity.js";

export interface postImageType {
    id?: number
    url: string
    caption?: string
    sort: number
    postId?: number
}

export class PostEntity {
    @Expose()
    id: number;

    @Expose()
    title: string;

    @Expose()
    description: string

    @Expose()
    userId: number

    @Expose()
    images: Array<postImageType>

    @Expose()
    user: UserEntity

    @Expose({ groups: ['detail'] })
    @FormatDate('datetime')
    createAt: Date;

    @Expose({ groups: ['detail'] })
    @FormatDate('datetime')
    updatedAt: Date;

    status: 1 | 0
}
