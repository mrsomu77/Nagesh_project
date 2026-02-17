import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const API = import.meta.env.VITE_API_URL;

export default function AdminProducts() {
  const [products, setProducts] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const token = localStorage.getItem("token");

  const fetchProducts = async () => {
    const res = await fetch(`${API}/api/admin/products`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setProducts(data.products || []);
  };

  const addProduct = async () => {
    await fetch(`${API}/api/admin/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name,
        slug: name.toLowerCase().replace(/\s+/g, "-"),
        price: Number(price),
        stock: 10,
      }),
    });

    setName("");
    setPrice("");
    fetchProducts();
  };

  const deleteProduct = async (id: string) => {
    await fetch(`${API}/api/admin/products/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    fetchProducts();
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Products</h1>

      {/* Add product */}
      <div className="flex gap-2 mb-6">
        <Input
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <Button onClick={addProduct}>Add</Button>
      </div>

      {/* Product list */}
      <table className="w-full border">
        <thead>
          <tr className="border-b">
            <th>Name</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id} className="border-b text-center">
              <td>{p.name}</td>
              <td>₹{p.price}</td>
              <td>
                <Button
                  variant="destructive"
                  onClick={() => deleteProduct(p._id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
