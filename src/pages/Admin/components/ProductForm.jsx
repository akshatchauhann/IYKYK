import React, { useRef } from "react";
import { Card, CardContent, Input, Button } from "../AdminUI";
import { Upload } from "lucide-react";

const ProductForm = React.memo(
  ({
    productData,
    setProductData,
    mainCategory,
    setMainCategory,
    subCategory,
    setSubCategory,
    previewUrls,
    formMode,
    handleAddProduct,
    handleUpdateProduct,
    handleImageChange,
    fileInputRef,
    imageFiles,
  }) => {
    return (
      <Card>
        <CardContent>
          <div className="mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-light text-stone-800 mb-1 sm:mb-2 tracking-wide">
              {formMode === "add" ? "Add New Artwork" : "Edit Artwork"}
            </h2>
            <p className="text-stone-600 text-sm sm:text-base">
              Curate masterpieces for your gallery collection
            </p>
          </div>

          <form
            onSubmit={
              formMode === "add" ? handleAddProduct : handleUpdateProduct
            }
            className="space-y-4 sm:space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-700">
                  Product Name
                </label>
                <Input
                  name="name"
                  placeholder="Enter Product Name"
                  required
                  className="text-sm sm:text-base"
                  value={productData.name}
                  onChange={(e) =>
                    setProductData({ ...productData, name: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-700">
                  Artist Name
                </label>
                <Input
                  name="artist"
                  placeholder="Enter artist name"
                  required
                  className="text-sm sm:text-base"
                  value={productData.artist}
                  onChange={(e) =>
                    setProductData({ ...productData, artist: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-700">
                  Price (₹)
                </label>
                <Input
                  name="price"
                  placeholder="0.00"
                  type="number"
                  step="0.01"
                  required
                  className="text-sm sm:text-base"
                  value={productData.price}
                  onChange={(e) =>
                    setProductData({ ...productData, price: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-700">
                  Discount (%)
                </label>
                <Input
                  name="discount"
                  placeholder="0"
                  type="number"
                  min="0"
                  max="100"
                  className="text-sm sm:text-base"
                  value={productData.discount}
                  onChange={(e) =>
                    setProductData({ ...productData, discount: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-stone-700">
                Description
              </label>
              <textarea
                name="description"
                placeholder="Describe the artwork, its inspiration, and unique qualities..."
                required
                rows={3}
                className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-xl border border-stone-300/50 bg-white/80 backdrop-blur-sm text-stone-800 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all duration-300 ease-out hover:border-amber-400/50 hover:bg-white resize-none text-sm sm:text-base"
                value={productData.description}
                onChange={(e) =>
                  setProductData({
                    ...productData,
                    description: e.target.value,
                  })
                }
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-700">
                  Main Category <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  className="w-full px-4 py-2 rounded-xl border border-stone-300/50 bg-white/80 backdrop-blur-sm text-stone-800 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500"
                  value={mainCategory}
                  onChange={(e) => {
                    setMainCategory(e.target.value);
                    setSubCategory("");
                  }}
                >
                  <option value="">Select Main Category</option>
                  <option value="Artwork">Artwork</option>
                  <option value="Poster">Poster</option>
                  <option value="Map">Map</option>
                  <option value="Documents">Documents</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-700">
                  Subcategory <span className="text-red-500">*</span>
                </label>
                <select
                  name="category"
                  required
                  disabled={!mainCategory}
                  className="w-full px-4 py-2 rounded-xl border border-stone-300/50 bg-white/80 backdrop-blur-sm text-stone-800 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 disabled:opacity-50"
                  value={subCategory}
                  onChange={(e) => setSubCategory(e.target.value)}
                >
                  <option value="">Select Subcategory</option>
                  {mainCategory === "Artwork" && (
                    <>
                      <option value="Indian Modern">Indian Modern</option>
                      <option value="Indian Contemporary">
                        Indian Contemporary
                      </option>
                      <option value="Foreign Modern">Foreign Modern</option>
                      <option value="Foreign Contemporary">
                        Foreign Contemporary
                      </option>
                      <option value="Hindu">Hindu</option>
                      <option value="Mughal">Mughal</option>
                    </>
                  )}
                  {mainCategory === "Poster" && (
                    <>
                      <option value="Indian Advertising">
                        Indian Advertising
                      </option>
                      <option value="Foreign Advertising">
                        Foreign Advertising
                      </option>
                      <option value="Indian Movies & Television Shows">
                        Indian Movies & Television Shows
                      </option>
                      <option value="Foreign Movies & Television Shows">
                        Foreign Movies & Television Shows
                      </option>
                      <option value="Indian Historical">
                        Indian Historical
                      </option>
                      <option value="Foreign Historical">
                        Foreign Historical
                      </option>
                      <option value="Cartoon Characters">
                        Cartoon Characters
                      </option>
                    </>
                  )}
                  {mainCategory === "Map" && (
                    <>
                      <option value="Indian Antiquarian">
                        Indian Antiquarian
                      </option>
                      <option value="Foreign Antiquarian">
                        Foreign Antiquarian
                      </option>
                    </>
                  )}
                  {mainCategory === "Documents" && (
                    <>
                      <option value="Historical">Historical</option>
                      <option value="Science and Mathematics">
                        Science and Mathematics
                      </option>
                      <option value="Notable Personalities">
                        Notable Personalities
                      </option>
                    </>
                  )}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-stone-700">
                Stock Count <span className="text-red-500">*</span>
              </label>
              <Input
                name="stock"
                placeholder="e.g., 5"
                required
                type="number"
                min="1"
                className="text-sm sm:text-base"
                value={productData.stock}
                onChange={(e) =>
                  setProductData({ ...productData, stock: e.target.value })
                }
              />
            </div>

            <div className="space-y-3 sm:space-y-4">
              <label className="text-sm font-medium text-stone-700">
                Artwork Images
              </label>
              <div className="border-2 border-dashed border-stone-300 rounded-xl p-4 sm:p-6 lg:p-8 text-center hover:border-amber-500 transition-colors duration-300">
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  className="hidden"
                  multiple
                />

                {imageFiles.length > 0 ? (
                  <div className="space-y-3 sm:space-y-4">
                    <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2 sm:gap-3 justify-items-center">
                      {previewUrls.map((url, idx) => (
                        <img
                          key={idx}
                          src={url}
                          alt={`Preview ${idx}`}
                          className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 object-cover rounded-lg shadow"
                        />
                      ))}
                    </div>
                    <Button
                      type="button"
                      onClick={() => fileInputRef.current.click()}
                      className="bg-stone-600 hover:bg-stone-700 text-white text-sm sm:text-base px-4 sm:px-6"
                    >
                      Change Images
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3 sm:space-y-4">
                    <div className="bg-stone-100 rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mx-auto">
                      <Upload className="w-6 h-6 sm:w-8 sm:h-8 text-stone-500" />
                    </div>
                    <div>
                      <p className="text-stone-700 font-medium mb-1 text-sm sm:text-base">
                        Upload artwork images
                      </p>
                      <p className="text-stone-500 text-xs sm:text-sm">
                        JPG, JPEG, PNG, or WEBP up to 10MB each
                      </p>
                    </div>
                    <Button
                      type="button"
                      onClick={() => fileInputRef.current.click()}
                      className="bg-stone-600 hover:bg-stone-700 text-white text-sm sm:text-base px-4 sm:px-6"
                    >
                      Choose Files
                    </Button>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-2 sm:pt-4 flex justify-center">
              <Button
                type="submit"
                className="w-full sm:w-auto px-6 sm:px-8 py-2 sm:py-3 text-sm sm:text-base flex justify-center"
              >
                {formMode === "add" ? "Add Product" : "Update Product"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    );
  }
);

export default ProductForm;
