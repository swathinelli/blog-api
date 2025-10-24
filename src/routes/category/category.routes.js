const express = require("express")
const CategoryModel = require("../../models/category.model")
const CategoryEntity = require("../../Entity/Category")
const catregoryController = require("../../controllers/categoryController")
const mongodb = require('mongoose').Types;
const isEmpty = require("../../utils/is-empty")
const authMiddleware = require("../../middleware/authMiddleware")

const router  = express.Router() 


router.post('/',authMiddleware, async (req,res)=> {
   try{
      let result
    //   console.log(req.body)
      if (req.body.type=='category') {
            result = catregoryController.verifyCreate(req.body);
        } else {
            result = catregoryController.verifySubcategoryCreate(req.body);
        }
    // console.log(req.body)
     if(!isEmpty(result.error)){
      return res.status(400).json({ status: 400, data: null, errors: result.error, message: "Fields Required" });
     }
     let slug = await CategoryEntity.GetCategorySlug(result.data.name);
    // console.log(slug)
     result.data.cat_slug = slug
    //  console.log(result.data.cat_slug)
     let category = new CategoryModel(result.data)
      category = await category.save()
      res.json({ status: 200, data: category, errors: false, message: "Category added successfully" })

   }catch (error) {
        res.json({ status: 500, data: null, errors: true, message: "Error while creating new category" });
    }
})


router.get("/all", async (req, res) => {
        let aggr = [{
            $graphLookup: {
                from: "blog_categories",
                startWith: "$_id",
                connectFromField: "_id",
                connectToField: "parent",
                maxDepth: 0,
                as: "subcategory",
                restrictSearchWithMatch: { $or: [{ deleted: { $exists: false } }, { deleted: false }] }
            }
        },
        {
            $match: { createdBy: { $exists: false }, parent: { $exists: false }, $or: [{ deleted: { $exists: false } }, { deleted: false }] }
        },
        {
            $sort: { position: 1 }
        }
        ];
        CategoryModel.aggregate(aggr)
            .exec()
            .then(docs => {
                if (docs.length > 0)
                    res.json({ status: 200, data: docs, errors: false, message: "All categories" });
                else
                    res.json({ status: 200, data: docs, errors: true, message: "No categories found" });
            }).catch(err => {
                console.log(err);
                res.status(500).json({ status: 500, data: null, errors: true, message: "Error while getting categories" })
            })
    })


    //DELETE A PRODUCT CATEGORY
router.delete("/:id",authMiddleware, (req, res) => {
    let query = { _id: req.params.id };
    if (!mongodb.ObjectId.isValid(req.params.id)) {
        res.status(400).json({ status: 400, data: null, errors: true, message: "Invalid category id" });
    }
    switch (String(req.user.role._id)) {
        case process.env.ADMIN_ROLE:
            break;
        default:
            return res.status(403).json({ status: 403, data: null, errors: true, message: "You can't access this resource" });
    }
    CategoryModel.findOneAndUpdate(query, { deleted: true, deletedAt: new Date().toISOString() }, { new: true }, (err, doc) => {
        if (err) {
            return res.status(500).json({ status: 500, data: null, errors: true, message: "Error while deleting the category" })
        }
        if (doc) {
            if (doc && String(doc.type) == "category") {
                CategoryModel.updateMany({ parent: doc._id }, { $set: { deleted: true } }).catch(console.log);
            }
            res.json({ status: 200, data: doc, errors: false, message: "Category deleted successfully!" });
        }
    })
})


router.put("/id/:id",authMiddleware, async (req, res) => {
    let result, query = { _id: req.params.id };
    if (mongodb.ObjectId.isValid(req.params.id)) {
        if ([process.env.ADMIN_ROLE].includes(String(req.user.role._id))) {
            result = catregoryController.verifyUpdate(req.body);
        } else {
            return res.status(403).json({ status: 403, data: null, errors: true, message: "You can't access this resource" });
        }
        // result = catregoryController.verifyUpdate(req.body)
        if (!isEmpty(result.error)) {
            return res.status(400).json({ status: 400, data: null, errors: result.error, message: "Fields Required" });
        }
        // if (req.file) {
        //     result.data.image = await S3Upload(IMG_DIR_CONSTS.CATEGORY, req.file);
        // }
        CategoryModel.findOneAndUpdate(query, result.data, { upsert: true, new: true }, async (err, doc) => {
            if (err)
                return res.status(500).json({ status: 500, data: null, errors: true, message: "Error while updating category" });
            else {
                if (doc && String(doc.type) == "category" && ("is_active" in result.data)) {
                    CategoryModel.updateMany({ parent: doc._id }, { $set: { is_active: result.data.is_active } }).catch(console.log);
                }

                doc = await CategoryModel.populate(doc, {
                    path: 'parent'
                })

                return res.status(200).json({ status: 200, data: doc, errors: false, message: "Category Updated Successfully" });
            }
        })
    } else {
        res.json({ status: 200, data: null, errors: true, message: "Invalid category id" });
    }
})

// GET ALL PRODUCT CATEGORY
router.get("/subcat/all/:id",authMiddleware, (req, res) => {
        if (!mongodb.ObjectId(req.params.id)) {
            return res.status(400).json({ status: 400, data: null, errors: true, message: "Invalid category id" });
        }
        let id = req.params.id;
        let query = { parent: id, $or: [{ deleted: { $exists: false } }, { deleted: false }] };
        // if (req.user && String(req.user.role._id) == process.env.VENDOR_ROLE) {
        //     query = { parent: id, $and: [{ $or: [{ deleted: { $exists: false } }, { deleted: false }] }, { $or: [{ adminOnly: { $exists: false } }, { adminOnly: false }] }] };
        // }
        CategoryModel.find(query).sort({ position: 1 })
            .populate("parent")
            .lean()
            .exec()
            .then(docs => {
                res.json({ status: 200, data: docs, errors: false, message: "All Categories" });
            })
            .catch(err => {
                console.log(err);
                res.status(500).json({ status: 500, data: null, errors: true, message: "Error while getting routes" })
            })
    })


    router.get("/id/:id",(req, res) => {
        if (!mongodb.ObjectId(req.params.id)) {
            return res.status(400).json({ status: 400, data: null, errors: true, message: "Invalid category id" });
        }
        CategoryModel.aggregate([{
            $match: { _id: mongodb.ObjectId(req.params.id) }
        },
        {
            $graphLookup: {
                from: "blog_categories",
                startWith: "$_id",
                connectFromField: "_id",
                connectToField: "parent",
                maxDepth: 0,
                as: "subcategory",
                restrictSearchWithMatch: { $or: [{ deleted: { $exists: false } }, { deleted: false }] }
            }
        }
        ])
            .exec().then(docs => {
                res.json({ status: 200, data: docs, errors: false, message: "Category" });
            }).catch(err => {
                res.status(500).json({ status: 500, data: null, errors: true, message: "Error while getting category" })
            })
    })


router.get("/idupward/:id", (req, res) => {
    // if (![process.env.ADMIN_ROLE, process.env.VENDOR_ROLE].includes(String(req.user.role._id))) {
    //     return res.status(403).json({ status: 403, data: null, errors: true, message: "You can't access this resource" });
    // }
    CategoryModel.aggregate([
        {
            $match: { _id: mongodb.ObjectId(req.params.id) }
        },
        {
            $addFields: { depth: -1 }
        },
        {
            $graphLookup: {
                from: "blog_categories",
                startWith: "$parent",
                connectFromField: "parent",
                connectToField: "_id",
                depthField: "depth",
                as: "parentCategories"
            }
        },
        {
            $addFields: { parentCategories: { $concatArrays: ["$parentCategories", ["$$ROOT"]] } }
        },
        {
            $graphLookup: {
                from: "blog_categories",
                startWith: "$_id",
                connectFromField: "_id",
                connectToField: "parent",
                as: "subcategory"
            }
        }
    ]).exec().then(docs => {
        if (docs.length > 0) {
            let obj = docs[0];
            obj.parentCategories.sort((a, b) => b.depth - a.depth);
            res.json({ status: 200, data: docs, errors: false, message: "Category" });
        }
        else
            res.json({ status: 200, data: docs, errors: true, message: "No category found" });
    }).catch(err => {
        res.status(500).json({ status: 500, data: null, errors: true, message: "Error while getting category" })
    })
})


module.exports = router