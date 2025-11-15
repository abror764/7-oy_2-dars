import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductService {
  constructor(@InjectModel(Product) private productModel: typeof Product) { }

  async create(createProductDto: CreateProductDto): Promise<{ message: string }> {
    const { title, description, price } = createProductDto
    await this.productModel.create({ title, description, price })
    return { message: "added new product" }
  }

  //////////////////////////////////////////////////////////////////////////////////findAll

  async findAll(): Promise<Product[]> {
    const product = this.productModel.findAll()
    return product
  }

  //////////////////////////////////////////////////////////////////////////////////findOne

  async findOne(id: number): Promise<Product> {
    const product = await this.productModel.findByPk(+id)

    if (!product) throw new NotFoundException("Product not found")
    return product
  }

  //////////////////////////////////////////////////////////////////////////////////update

  async update(id: number, updateProductDto: UpdateProductDto): Promise<{ message: String }> {
    const product = await this.findOne(+id)
    product.update(updateProductDto)
    return { message: "update product" }
  }

  //////////////////////////////////////////////////////////////////////////////////remove


  async remove(id: number): Promise<{ message: String }> {
    const product = await this.productModel.findOne({ where: { id } })

    if (!product) throw new NotFoundException("Product not found")

    await this.productModel.destroy({ where: { id } })
    return { message: "delete product" }
  }
}
