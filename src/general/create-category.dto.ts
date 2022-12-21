import { IsNotEmpty } from 'class-validator';

export class CreateCategoryDto {
  @IsNotEmpty({
    message: 'A categoria não pode ser vazia',
  })
  category: string;
  label: string;
  value: number;
  _id: string;
}
