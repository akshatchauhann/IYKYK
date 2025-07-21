import React from "react";
import { Card, CardContent, Button } from "../AdminUI";
import { Eye, Edit, Trash2, Package, Image as ImageIcon } from "lucide-react";

<<<<<<< HEAD
const AllProducts = React.memo(({
  products,
  categories,
  selectedCategory,
  setSelectedCategory,
  handleEditClick,
  deleteProduct,
}) => {
  return (
    <Card>
      <CardContent>
        <div className="mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
            All Products
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Manage your complete artwork collection
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === "all"
                  ? "bg-amber-500 text-white"
                  : "bg-stone-100 text-stone-700 hover:bg-stone-200"
              }`}
            >
              All Categories
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category
=======
const AllProducts = React.memo(
  ({
    products,
    categories,
    selectedCategory,
    setSelectedCategory,
    handleEditClick,
    deleteProduct,
  }) => {
    return (
      <Card>
        <CardContent>
          <div className="mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
              All Products
            </h2>
            <p className="text-stone-600 text-sm sm:text-base">
              Manage your complete artwork collection
            </p>
          </div>

          {/* Category Filter */}
          <div className="mb-6">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === "all"
>>>>>>> d3f4add77f2763ef67d06ff2b4d7e5395b9518a6
                    ? "bg-amber-500 text-white"
                    : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                }`}
              >
<<<<<<< HEAD
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {products.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {products
              .filter(
                (product) =>
                  selectedCategory === "all" ||
                  product.category.main === selectedCategory
              )
              .map((product) => (
                <div
                  key={product._id}
                  className="bg-white rounded-xl border border-stone-200 overflow-hidden hover:shadow-lg transition-shadow duration-300"
                >
                  {/* Product Image */}
                  <div className="h-[250px] w-full bg-stone-100 relative">
                    {product.images && product.images.length > 0 ? (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ImageIcon className="w-12 h-12 text-stone-400" />
                      </div>
                    )}
                    <div className="absolute top-2 right-2 bg-amber-500 text-white px-2 py-1 rounded-md text-xs font-medium">
                      {product.category.main}
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-4">
                    <h3 className="font-semibold text-stone-800 text-lg mb-1 truncate">
                      {product.name}
                    </h3>
                    <p className="text-stone-600 text-sm mb-2">
                      by {product.artist}
                    </p>
                    <p className="text-stone-700 text-sm mb-3 line-clamp-2">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-bold text-stone-800">
                          ₹{product.price}
                        </span>
                        {product.discount > 0 && (
                          <span className="text-sm text-green-600 font-medium">
                            {product.discount}% off
                          </span>
                        )}
                      </div>
                      <span className="text-sm text-stone-600">
                        Stock: {product.stock}
                      </span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2">
                      <Button 
                        onClick={() => handleEditClick(product)}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm py-2"
                      >
                        <Edit className="w-3 h-3 mr-1" />
                        Edit
                      </Button>
                      <Button  
                        onClick={() => deleteProduct(product._id)}
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm py-2"
                      >
                        <Trash2 className="w-3 h-3 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <div className="text-center py-8 sm:py-12">
            <div className="bg-stone-100 rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Package className="w-6 h-6 sm:w-8 sm:h-8 text-stone-400" />
            </div>
            <p className="text-stone-600 text-sm sm:text-base">
              No products found
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
});
=======
                All Categories
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-amber-500 text-white"
                      : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          {products.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {products
                .filter(
                  (product) =>
                    selectedCategory === "all" ||
                    product.category.main === selectedCategory
                )
                .map((product) => (
                  <div
                    key={product._id}
                    className="bg-white rounded-xl border border-stone-200 overflow-hidden hover:shadow-lg transition-shadow duration-300"
                  >
                    {/* Product Image */}
                    <div className="h-[250px] w-full bg-stone-100 relative">
                      {product.images && product.images.length > 0 ? (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ImageIcon className="w-12 h-12 text-stone-400" />
                        </div>
                      )}
                      <div className="absolute top-2 right-2 bg-amber-500 text-white px-2 py-1 rounded-md text-xs font-medium">
                        {product.category.main}
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="p-4">
                      <h3 className="font-semibold text-stone-800 text-lg mb-1 truncate">
                        {product.name}
                      </h3>
                      <p className="text-stone-600 text-sm mb-2">
                        by {product.artist}
                      </p>
                      <p className="text-stone-700 text-sm mb-3 line-clamp-2">
                        {product.description}
                      </p>

                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-bold text-stone-800">
                            ₹{product.price}
                          </span>
                          {product.discount > 0 && (
                            <span className="text-sm text-green-600 font-medium">
                              {product.discount}% off
                            </span>
                          )}
                        </div>
                        <span className="text-sm text-stone-600">
                          Stock: {product.stock}
                        </span>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex space-x-2">
                        <Button
                          onClick={() => handleEditClick(product)}
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm py-2"
                        >
                          <Edit className="w-3 h-3 mr-1" />
                          Edit
                        </Button>
                        <Button
                          onClick={() => deleteProduct(product._id)}
                          className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm py-2"
                        >
                          <Trash2 className="w-3 h-3 mr-1" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <div className="text-center py-8 sm:py-12">
              <div className="bg-stone-100 rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Package className="w-6 h-6 sm:w-8 sm:h-8 text-stone-400" />
              </div>
              <p className="text-stone-600 text-sm sm:text-base">
                No products found
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }
);
>>>>>>> d3f4add77f2763ef67d06ff2b4d7e5395b9518a6

export default AllProducts;
