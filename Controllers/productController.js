const products = require('../Models/productModel')

// getallproducts
exports.getAllProductsController = async(req,res)=>{
    try{
        const result = await products.find()
        res.status(200).json(result)
    }catch(err){
        res.status(401).json(err)
    }
}

// getproduct
// exports.getProductController = async(req,res)=>{
//     const {id} = req.params
//     try{
//         const result = await products.findById({id})
//         res.status(200).json(result)
//     }catch(err){
//         res.status(401).json(err)
//     }
// }
// get single product
// exports.getProductController = async (req, res) => {
//     const { id } = req.params; // get id from URL
//     try {
//         const result = await products.findById(id); // just pass id, not {id}
//         if (!result) {
//             return res.status(404).json({ message: "Product not found" });
//         }
//         res.status(200).json(result);
//     } catch (err) {
//         res.status(500).json({ message: "Server error", error: err.message });
//     }
// };
// controllers/productController.js
exports.getProductController = async (req, res) => {
    const { id } = req.params; // get from URL
    try {
        const result = await products.findById(id); // just id, not {id}
        if (!result) return res.status(404).json({ message: "Product not found" });
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

