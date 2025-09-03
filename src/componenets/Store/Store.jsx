import { useState } from "react";
import { IconSwitch } from "../IconSwitch/IconSwitch";
import { CardsView } from "../CardView/Cardview";
import { ListView } from "../ListView/ListView";
import { products } from "../../data"



export function Store() {

  const [view, setView] = useState("module"); 

  const onSwitch = () => {
    setView(view === "module" ? "list" : "module");
  };

  return (
    <div className="store">
      <IconSwitch
        icon={view === "module" ? "view_list" : "view_module"}
        onSwitch={onSwitch}
      />
      {view === "module" ? (
        <CardsView cards={products} />
      ) : (
        <ListView items={products} />
      )}
    </div>
  );
}