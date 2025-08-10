import { IsOptional, IsString, IsBoolean } from 'class-validator';

export class UpdateMenuDto {
  @IsOptional()
  @IsString()
  label?: string;
  parentId?: string | null;

  @IsOptional()
  @IsString()
  parentSlug?: string | null;

  @IsOptional()
  @IsBoolean()
  isLeaf?: boolean;

  @IsOptional()
  @IsString()
  slug?: string;
}
