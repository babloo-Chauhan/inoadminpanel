import React, { useState } from "react";
import { Plus, ChevronDown, Eye, Edit, Trash2, Star } from "lucide-react";

const Product = () => {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [timeFilter, setTimeFilter] = useState("This Month");

  // Sample product data with "status"
  const products = [
    {
      id: 1,
      name: "Gray cap for man",
      image:
        "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=60&h=60&fit=crop",
      sizes: ["S", "M", "L"],
      price: 80.0,
      stockLeft: 428,
      sold: 150,
      category: "Cap",
      rating: 4.5,
      reviews: 55,
      status: "Active",
    },
    {
      id: 2,
      name: "Woman Dress",
      image:
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=60&h=60&fit=crop",
      sizes: ["S", "M", "L", "XL"],
      price: 80.0,
      stockLeft: 567,
      sold: 345,
      category: "Fashion",
      rating: 4.9,
      reviews: 50,
      status: "Out of Stock",
    },
    {
      id: 3,
      name: "Olive lather",
      image:
        "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=60&h=60&fit=crop",
      sizes: ["S", "M"],
      price: 136.0,
      stockLeft: 247,
      sold: 79,
      category: "Hand Bag",
      rating: 4.5,
      reviews: 45,
      status: "Low Stock",
    },
  ];

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedProducts(products.map((product) => product.id));
    } else {
      setSelectedProducts([]);
    }
  };

  const handleSelectProduct = (productId, checked) => {
    if (checked) {
      setSelectedProducts([...selectedProducts, productId]);
    } else {
      setSelectedProducts(selectedProducts.filter((id) => id !== productId));
    }
  };

  const renderStars = (rating) => (
    <div className="flex items-center">
      <Star size={16} className="text-yellow-400 fill-current" />
      <span className="ml-1 text-sm text-gray-600">{rating}</span>
    </div>
  );

  const getStatusClasses = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-600";
      case "Out of Stock":
        return "bg-red-100 text-red-600";
      case "Low Stock":
        return "bg-yellow-100 text-yellow-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="bg-white text-black rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center p-6 border-b border-gray-200 gap-4">
        <h1 className="text-2xl font-bold">All Product List</h1>
        <div className="flex gap-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
            <Plus size={20} />
            Add Product
          </button>
          <button className="bg-gray-200 text-black px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-300 transition-colors">
            {timeFilter}
            <ChevronDown size={16} />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-4 text-left">
                <input
                  type="checkbox"
                  className="rounded border-gray-400 text-blue-600 focus:ring-blue-500"
                  checked={selectedProducts.length === products.length}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                />
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                Product
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                Price
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                Stock
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                Rating
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map((product) => (
              <tr
                key={product.id}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    className="rounded border-gray-400 text-blue-600 focus:ring-blue-500"
                    checked={selectedProducts.includes(product.id)}
                    onChange={(e) =>
                      handleSelectProduct(product.id, e.target.checked)
                    }
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <img
                      className="h-12 w-12 rounded-lg object-cover"
                      src={product.image}
                      alt={product.name}
                    />
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {product.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {product.sizes.join(", ")}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  ${product.price.toFixed(2)}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {product.stockLeft} left <br />
                  <span className="text-gray-400">{product.sold} sold</span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className="px-2 py-1 rounded-full bg-gray-200 text-gray-700 text-xs font-medium">
                    {product.category}
                  </span>
                </td>
                <td className="px-6 py-4">{renderStars(product.rating)}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusClasses(
                      product.status
                    )}`}
                  >
                    {product.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <button className="p-2 rounded-full bg-gray-200 text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors">
                      <Eye size={16} />
                    </button>
                    <button className="p-2 rounded-full bg-gray-200 text-gray-600 hover:bg-yellow-100 hover:text-yellow-600 transition-colors">
                      <Edit size={16} />
                    </button>
                    <button className="p-2 rounded-full bg-gray-200 text-gray-600 hover:bg-red-100 hover:text-red-600 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Stats */}
      <div className="px-6 py-4 border-t border-gray-200">
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 gap-2">
          <span>Showing {products.length} products</span>
          <div className="flex items-center gap-4">
            <span>Total Products: {products.length}</span>
            <span>
              Total Value: $
              {products
                .reduce((sum, product) => sum + product.price, 0)
                .toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
