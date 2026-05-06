import "./ProductCard.css";

export default function ProductCard({ product }: any) {
  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <span>${product.price}</span>
    </div>
  );
}
