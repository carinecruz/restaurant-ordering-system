import { FoodItem } from "../../store/orderSlice"

interface Props {
    items: Array<FoodItem>
}

const Menu = ({items}: Props) => {
    
    return (
        <div>
        {items.map(({name, id, price})=><div key={id}>
            <h2>{name}</h2>
            <p>{price}</p>
        </div>)}
        </div>
    )
}

export default Menu