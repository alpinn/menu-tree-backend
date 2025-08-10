import { IsOptional, IsString, IsBoolean, IsUUID } from 'class-validator';

export class CreateMenuDto {
  @IsString()
  label: string;

  @IsOptional()
  @IsUUID()
  parentId?: string;

  @IsOptional()
  @IsString()
  parentSlug?: string;

  @IsOptional()
  @IsBoolean()
  isLeaf?: boolean;

  @IsOptional()
  @IsString()
  slug?: string;
}
