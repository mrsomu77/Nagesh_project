import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Eye, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import type { Product } from '@/types/database';


interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [buying, setBuying] = useState(false);
  const discount = product.compare_price 
    ? Math.round(((product.compare_price - product.price) / product.compare_price) * 100)
    : 0;

  

const handleAddToCart = async (e: React.MouseEvent) => {
  e.preventDefault();
  e.stopPropagation();

  const token = localStorage.getItem("token");

  console.log("PRODUCT:", product);
  console.log("ID SENT:", product._id || product.id);

  if (!token) {
    alert("Please login first");
    return;
  }

  console.log("PRODUCT:", product); // ✅ HERE

 const res = await fetch(`${import.meta.env.VITE_API_URL}/api/cart/add`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
  body: JSON.stringify({
    product_id: product.id, // use _id for MongoDB
  }),
});



  const data = await res.json();
  console.log("RESPONSE:", data);

  if (data.success) {
    alert("✅ Added to cart!");
  } else {
    alert(data.message);
  }
};


  return (
    <div className="card-product group">
      <Link to={`/product/${product.slug}`} className="block">
        {/* Image container */}
        <div className="relative aspect-square overflow-hidden bg-secondary">
          <img
            src={product.image_url || '/placeholder.svg'}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {discount > 0 && (
              <span className="badge-sale">-{discount}%</span>
            )}
            {product.is_featured && (
              <span className="badge-featured">Featured</span>
            )}
          </div>

          {/* Quick actions */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button className="w-9 h-9 bg-background rounded-full flex items-center justify-center shadow-md hover:bg-primary hover:text-primary-foreground transition-colors">
              <Heart className="w-4 h-4" />
            </button>
            <button className="w-9 h-9 bg-background rounded-full flex items-center justify-center shadow-md hover:bg-primary hover:text-primary-foreground transition-colors">
              <Eye className="w-4 h-4" />
            </button>
          </div>

          {/* Add to cart button overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-foreground/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button 
              onClick={handleAddToCart}
              className="w-full bg-primary hover:bg-industrial-orange-dark"
              size="sm"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>
          </div>
        </div>

        {/* Product info */}
        <div className="p-4">
          {/* Brand */}
          {product.brand && (
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
              {product.brand}
            </p>
          )}
          
          {/* Name */}
          <h3 className="font-medium text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          
          {/* Rating placeholder */}
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-warning text-warning" />
            ))}
            <span className="text-xs text-muted-foreground ml-1">(24)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-foreground">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.compare_price && (
              <span className="text-sm text-muted-foreground line-through">
                ₹{product.compare_price.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* Stock status */}
          {product.stock <= 10 && product.stock > 0 && (
            <p className="text-xs text-warning mt-2">
              Only {product.stock} left in stock
            </p>
          )}
          {product.stock === 0 && (
            <p className="text-xs text-destructive mt-2">
              Out of stock
            </p>
          )}
        </div>
      </Link>
    </div>
  );
};
