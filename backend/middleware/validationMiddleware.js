const Joi = require('joi');

const productSchema = Joi.object({
  name: Joi.string().required().min(3).max(255),
  category: Joi.string().required(),
  price: Joi.number().required().min(0),
  quantity: Joi.number().required().integer().min(0),
  description: Joi.string().allow('', null)
}).options({ stripUnknown: true }); // strips id, created_at, updated_at from PUT requests

module.exports = { productSchema };
