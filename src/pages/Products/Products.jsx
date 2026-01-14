import { useStore } from "../Store/store";

function Products() {
  const items = useStore((state) => state.items);
  return (
    <div className="products-container">
      <h2>Mahsulotlar bo'limi</h2>
      {items.length === 0 ? (
        <p>Loading</p>
      ) : (
        <div className="product-grid">
          {items.map((p) => (
            <div key={p.id} className="product-card">
              <h3>
                <strong>Title : </strong>
                {p.title}
              </h3>
              <p>
                <strong>Description</strong> : {p.description}
              </p>
              <div className="product-price">
                <strong>Narx : </strong>
                {p.price} so'm
              </div>
              <small className="product-id">
                <strong>ID:</strong> {p.id}
              </small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default Products;
