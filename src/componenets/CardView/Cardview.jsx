import { ShopCard } from "../ShopCard/ShopCard";

export function CardsView({ cards }) {
  return (
   <div className="cards-view"> 
     {cards.map((product, index) => ( 
       <ShopCard key={index} product={product} />
      ))}
    </div>
  );
}