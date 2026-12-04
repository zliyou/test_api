import { IsNotEmpty, IsOptional } from "class-validator"
import { postImageType } from "../entities/post.entity.js"


export class CreatePostDto {
    @IsOptional()
    title?: string
    
    @IsOptional()
    description?: string

    @IsNotEmpty({ message: "请上传图片" })
    images: postImageType[]

    @IsOptional()
    userId: number

    @IsOptional()
    status: 1 | 0
}
