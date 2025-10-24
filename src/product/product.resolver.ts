import { Resolver, Query, Mutation, Args, ID } from "@nestjs/graphql";
import { ProductsService } from "./product.service";
import { Product } from "./entities/product.entity";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";

@Resolver(() => Product)
export class ProductsResolver {
  constructor(private readonly productsService: ProductsService) {}

  @Query(() => [Product], { name: "products" })
  findAll() {
    return this.productsService.findAll();
  }

  @Query(() => Product, { name: "product" })
  findOne(@Args("id", { type: () => ID }) id: number) {
    return this.productsService.findOne(+id);
  }

  @Mutation(() => Product)
  createProduct(@Args("createProduct") createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Mutation(() => Product)
  updateProduct(
    @Args("id", { type: () => ID }) id: number,
    @Args("updateProduct") updateProductDto: UpdateProductDto
  ) {
    return this.productsService.update(+id, updateProductDto);
  }

  @Mutation(() => Boolean)
  removeProduct(@Args("id", { type: () => ID }) id: number) {
    return this.productsService.remove(+id);
  }
}
