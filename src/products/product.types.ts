import { IsString, MinLength, MaxLength, IsPositive, IsInt, Min, IsOptional } from 'class-validator';

export type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
  categoryId: number;
};

export class CreateProductInput {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name!: string;

  @IsPositive()
  price!: number;

  @IsInt()
  @Min(0)
  stock!: number;

  @IsInt()
  @Min(1)
  categoryId!: number;
}

export class UpdateProductInput {
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name?: string;

  @IsOptional()
  @IsPositive()
  price?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  stock?: number;
}
// esta carpeta .types en realidad seria de DTO (Data Transfer Object) pero no tengo ganas de crear un nuevo archivo con el class validator
// y cambiar todas las dependencias asi en los modulos de products que se queda asi (Recordatorio por las dudas).
// Tener en cuenta que se cambio los tipos CreateProductInput y UpdateProductInput para que sean clases DTO.