const Deal = require("../model/Deal");
const HomeCategory = require("../model/HomeCategory");

class DealService {
  async getDeals() {
    return await Deal.find().populate({ path: "category" });
  }

  async createDeals(deal) {
    try {
      const category = await HomeCategory.findById(deal.category._id);
      if (!category) throw new Error("Category not found");

      const newDeal = new Deal({
        ...deal,
        category: category,
      });
      const savedDeal = await newDeal.save();
      return await Deal.findById(savedDeal._id).populate({ path: "category" });
    } catch (error) {
      throw new Error(error.message);
    }
  }

  async updateDeal(deal, id) {
    // Find the existing deal by ID
    const existingDeal = await Deal.findById(id).populate({ path: "category" });

    if (!existingDeal) {
      throw new Error("Deal not found");
    }

    // Prepare update object
    const updateFields = {};

    // Update discount if provided
    if (deal.discount !== undefined) updateFields.discount = deal.discount;

    // Update category if provided
    if (deal.category) {
      const category = await HomeCategory.findById(deal.category);
      if (!category) throw new Error("Category not found");
      updateFields.category = category._id;
    }

    // Update the deal and return the new document
    const updatedDeal = await Deal.findByIdAndUpdate(
      existingDeal._id,
      updateFields,
      { new: true }
    ).populate({ path: "category" });

    return updatedDeal;
  }

  async deleteDeal(id) {
    const deal = await Deal.findById(id);
    if (!deal) {
      throw new Error("Deal not found");
    }
    await Deal.deleteOne({ _id: id });
  }
}

module.exports = new DealService();