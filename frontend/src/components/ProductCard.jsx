export default function ProductCard({ product }) {
  return (
    <div className="product-card hover-glow">
      <img src={product.image} />
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <button>Add To Cart</button>
    </div>
  );
}
