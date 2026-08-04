import { useState } from "react";
import { products as initialProducts, categories } from "./assets/data";
import {
  Cable,
  Headphones,
  Laptop,
  Mouse,
  Settings,
  TabletSmartphone,
} from "lucide-react";

function CategoryIcon(category) {
  switch (category.icon) {
    case "mouse":
      return <Mouse className="h-5 w-5 text-blue-600" />;
    case "laptop":
      return <Laptop className="h-5 w-5 text-blue-600" />;
    case "tablet-smartphone":
      return <TabletSmartphone className="h-5 w-5 text-blue-600" />;
    case "headphones":
      return <Headphones className="h-5 w-5 text-blue-600" />;
    case "cable":
      return <Cable className="h-5 w-5 text-blue-600" />;
    default:
      return <Settings className="h-5 w-5 text-blue-600" />;
  }
}

export default function Home() {
  /**
   * Your code goes here.
   * Tailwind CSS has been installed and configured but it is not strictly required.
   */
  const [products, setProducts] = useState(initialProducts);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProductId, setSelectedProductId] = useState("");
  const [amount, setAmount] = useState(0);
  const [error, setError] = useState("");
  const [purchaseList, setPurchaseList] = useState([]);

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === Number(selectedCategory));

  const selectedProduct = products.find(
    (p) => p.id === Number(selectedProductId)
  );

  function handleCategoryChange(e) {
    setSelectedCategory(e.target.value);
    setSelectedProductId("");
    setAmount(0);
    setError("");
  }

  function handleProductChange(e) {
    setSelectedProductId(e.target.value);
    setAmount(0);
    setError("");
  }

  function handleAmountChange(e) {
    setAmount(Number(e.target.value));
    setError("");
  }

  function handleAddItem() {
    if (!selectedProduct) return;

    if (amount <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    if (amount > selectedProduct.inventory) {
      setError(`Not enough item, only ${selectedProduct.inventory} left`);
      return;
    }

    setError("");

    setPurchaseList((prev) => {
      const existing = prev.find((item) => item.id === selectedProduct.id);
      if (existing) {
        return prev.map((item) =>
          item.id === selectedProduct.id
            ? { ...item, amount: item.amount + amount }
            : item
        );
      }
      return [...prev, { ...selectedProduct, amount }];
    });

    setProducts((prev) =>
      prev.map((p) =>
        p.id === selectedProduct.id
          ? { ...p, inventory: p.inventory - amount }
          : p
      )
    );

    setAmount(0);
  }

  const grandTotal = purchaseList.reduce(
    (sum, item) =>
      sum + item.sellPrice * (1 - item.discount / 100) * item.amount,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow p-6 w-full max-w-4xl">
        <div className="flex items-center gap-4 mb-4">
          <label className="w-32 text-sm font-medium">Select Category:</label>
          <select
            value={selectedCategory}
            onChange={handleCategoryChange}
            className="border rounded px-3 py-2 flex-1 max-w-xs"
          >
            <option value="all">All</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-4 mb-4 flex-wrap">
          <label className="w-32 text-sm font-medium">Select Product:</label>
          <select
            value={selectedProductId}
            onChange={handleProductChange}
            className="border rounded px-3 py-2 flex-1 max-w-xs"
          >
            <option value="">Please Select An Item</option>
            {filteredProducts.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>

          <label className="text-sm font-medium ml-2">Amount:</label>
          <input
            type="number"
            value={amount}
            disabled={!selectedProduct}
            onChange={handleAmountChange}
            className="border rounded px-3 py-2 w-20 disabled:bg-gray-300"
          />

          <button
            onClick={handleAddItem}
            disabled={!selectedProduct || amount <= 0}
            className="bg-blue-600 disabled:bg-gray-300 text-white font-semibold px-4 py-2 rounded"
          >
            Add Item
          </button>

          {error && <span className="text-red-500 text-sm">{error}</span>}
        </div>

        <table className="w-full border-collapse text-sm mt-4">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-2 py-2 text-left">#</th>
              <th className="border px-2 py-2 text-left">ID</th>
              <th className="border px-2 py-2 text-left">Item</th>
              <th className="border px-2 py-2 text-left">Category</th>
              <th className="border px-2 py-2 text-left">Price</th>
              <th className="border px-2 py-2 text-left">Discount</th>
              <th className="border px-2 py-2 text-left">Amount</th>
              <th className="border px-2 py-2 text-left">Total</th>
            </tr>
          </thead>
          <tbody>
            {purchaseList.map((item, idx) => {
              const category = categories.find((c) => c.id === item.category);
              const subtotal =
                item.sellPrice * (1 - item.discount / 100) * item.amount;
              return (
                <tr key={item.id}>
                  <td className="border px-2 py-2">{idx}</td>
                  <td className="border px-2 py-2">{item.id}</td>
                  <td className="border px-2 py-2">{item.title}</td>
                  <td className="border px-2 py-2">
                    {category && CategoryIcon(category)}
                  </td>
                  <td className="border px-2 py-2">{item.sellPrice}</td>
                  <td className="border px-2 py-2">{item.discount}%</td>
                  <td className="border px-2 py-2">{item.amount}</td>
                  <td className="border px-2 py-2">{subtotal}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="mt-4 text-blue-700 font-medium">
          Total: {grandTotal}
        </div>
      </div>
    </div>
  );
}
