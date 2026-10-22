import Joi from "joi";

export let listingSchema =Joi.object({
  
      title: Joi.string().required(),
      Country: Joi.string().required(),
      Location: Joi.string().required(),
      desp:Joi.string().required(),
      price:Joi.number().required().min(0),
      image:Joi.string().allow("",null),

})

export let reviewValidator = Joi.object({
      comment:Joi.string().required(),
      rating:Joi.number().required().min(1).max(5)
})

