const Category = require("../model/Category.js");
const Product = require("../model/Product.js");
const calculateDiscountPercentage = require("../util/CalculateDiscountPercentage.js");


class ProductService {
  async createProduct(req, seller) {
    try {
      const discountPercent = calculateDiscountPercentage(
        req.mrpPrice,
        req.sellingPrice
      );

      const sellingPrice =
        req.sellingPrice ||
        req.mrpPrice - (req.mrpPrice * discountPercent / 100);

      const category1 = await this.createOrGetCategory(req.category, 1);
      const category2 = await this.createOrGetCategory(
        req.category2,
        2,
        category1._id
      );
      const category3 = await this.createOrGetCategory(
        req.category3,
        3,
        category2._id
      );

      const product = new Product({
        title: req.title,
        description: req.description,
        images: req.images,
        sellingPrice,
        mrpPrice: req.mrpPrice,
        discountPercent,
        size: req.sizes,
        color: req.color,
        quantity: req.quantity,
        seller: seller._id,
        category: category3._id,
        numRatings: req.numRatings || 0,
      });

      return await product.save();

    } catch (error) {
      throw new Error(error.message);
    }
  }

  async createOrGetCategory(categoryId, level, parentId = null) {
    let category = await Category.findOne({ categoryId});

    if (!category) {
      category = new Category({
        categoryId,
        level,
        parentCategory: parentId,
      });
      category = await category.save();
    }
    return category;
  }

  async deleteProduct(productId) {
    try {
      await Product.findByIdAndDelete(productId);
      return "Product deleted..";
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async updateProduct(productId, updateProductData) {
    try {
      const product = await Product.findByIdAndUpdate(
        productId,
        updateProductData,
        { new: true }
      );
      return product;
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async findProductById(productId) {
    try {
      const product = await Product.findById(productId);

      if (!product) {
        throw new Error("Product not found");
      }
      return product;
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async searchProduct(query) {
    try {
      const products = await Product.find({ title: new RegExp(query, "i") });
      return products;
    } catch (n) {
      throw new Error(error.message);
    }
  }

  async getProductBySeller(sellerId) {
    console.log("Seller ID at backend:", sellerId);

    return await Product.find({ seller: sellerId });

  }

  async getAllProducts(req) {
    const filterQuery = {};

    if (req.category) {
      const category = await Category.findOne({ categoryId: req.category });

      if (!category) {
        return {
          content: [],
          totalpages: 0,
          totalElement: 0,
        };
      }
      filterQuery.category = category._id.toString();
    }

    if (req.color) {
      filterQuery.color = req.color;
    }

    if (req.minPrice && req.maxPrice) {
      filterQuery.sellingPrice = { $gte: req.minPrice, $lte: req.maxPrice };
    }

    if (req.minDiscount) {
      filterQuery.discountPercent = { $gte: req.minDiscount };
    }

    if (req.size) {
      filterQuery.size = req.size;
    }
    let sortQuery = {};
    if (req.sort === "price_low") {
      sortQuery.sellingPrice = 1;
    } else if (req.sort == "price_high") {
      sortQuery.sellingPrice = -1;
    }

    const products = await Product.find(filterQuery)
      .populate("seller", "businessDetails businessName email")
      .sort(sortQuery)
      .skip(req.pageNumber * 10)
      .limit(10);

    const totalElement = await Product.countDocuments(filterQuery);

    const totalpages = Math.ceil(totalElement / 10); //if 73 products 73/10 => 7.3 => 8 => 3 products will be shown in 8th page

    const res = {
      content: products,
      totalpages: totalpages,
      totalElement: totalElement,
    };

    return res;
  }
}

module.exports = new ProductService();
