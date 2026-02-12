import ProductCard from "../components/ProductCard";

const sample = [
  { name: "Laptop", price: 55000, image: "https://via.placeholder.com/200" },
  { name: "Phone", price: 20000, image: "https://via.placeholder.com/200" }
];

export default function Products() {
  return (
    <div className="product-grid">
      {sample.map((p, i) => (
        <ProductCard key={i} product={p} />
      ))}
    </div>
  );
}
