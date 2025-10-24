import { InputType, Field, Float } from "@nestjs/graphql";

@InputType()
export class CreateProductDto {
  @Field()
  name: string;

  @Field(() => Float)
  price: number;

  @Field({ nullable: true })
  description?: string;

  @Field({ nullable: true, defaultValue: true })
  isActive?: boolean;
}
