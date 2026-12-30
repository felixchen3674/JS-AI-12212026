// rules
// 1. can only return one JSX
import "./productCard.css";

interface ProductCardProps {
  id: number;
  title: string;
  price: number;
  stock: number;
}

export default function ProductCard(props: ProductCardProps) {
  console.log(props);

  const { title, price, stock } = props;

  const message = stock > 0 ? `In stock: ${stock}` : "Out of inventory";

  return (
    <div className="product-card">
      <div>
        Title: {title}: <span>¥{price}</span>
      </div>
      {/* <div className="stock">{message}</div> */}

      {stock > 0 ? (
        <div>In stock: {stock}</div>
      ) : (
        <div className="stock">Out of inventory</div>
      )}
    </div>
  );
}
