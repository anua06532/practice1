function ProductCard( props ) {
  return (
    <div className="product-card">
      <h2>{props.title}</h2>
      <p>Price: ${props.price}</p>
    </div>
  );
}

export default ProductCard;