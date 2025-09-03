export function ShopItem({product}) {
    return (
        <div  className="shop-item">
          <img src={product.img}  />
          <h2>{product.name}</h2>
          <span className="color">{product.color}</span>
          <span className="price">${product.price}</span>
          <button>Add to cart</button>
        </div>
    )
}