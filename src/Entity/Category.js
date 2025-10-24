const CategoryModel = require("../models/category.model");
const slugify = require("slugify");
const slugifyOptions = {
    replacement: '-',  // replace spaces with replacement character, defaults to `-`
    remove: /[*+~.()'"!:@]/g, // remove characters that match regex, defaults to `undefined`
    lower: true      // convert to lower case, defaults to `false`
};
class Category {
    static async GetCategorySlug(name) {
        let finalName = slugify(name, slugifyOptions);
        let docs = await CategoryModel.find({ cat_slug: finalName }).lean().exec();
        if (docs.length > 0) {
            finalName = `${finalName}-${docs.length + 1}`;
        }
        return finalName;
    }

}
module.exports = Category;