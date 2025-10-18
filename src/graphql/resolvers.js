
const Product = require('../models/Product');


const resolvers = {
    Query: {
        // getting all products
        products: async () => await Product.find({}),
        // getting single product
        product: async (_, {id}) => await Product.findById(id)
    },
    Mutation: {
        createProduct: async(_, args) => {
            const newlyCreatedProduct = new Product(args);
            await newlyCreatedProduct.save();
            return newlyCreatedProduct;
        },
        //delete product
        deleteProduct: async (_, {id}) => {
            const deletedProduct = await Product.findByIdAndDelete(id);
            return deletedProduct ? true : false;
        },

       //update product
       updateProduct: async (_, {id, ...args}) => {
        const updatedProduct = await Product.findByIdAndUpdate(id, args, {new: true});
        return updatedProduct;
       }
    }
}

module.exports = resolvers;