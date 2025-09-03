export function ShopCard({product}) {
    return ( 
    <div className="shop-card"> 
      <h2>{product.name}</h2> 
      <span className="color">{product.color}</span> 
      <img src={product.img} /> 
      <div className="card-footer"> 
        <span className="price">${product.price}</span>
        <button>Add to cart</button>
      </div> 
    </div> 
    );
}