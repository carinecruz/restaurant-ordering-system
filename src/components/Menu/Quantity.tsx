import { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem, AddOnItem } from "../../store/orderSlice";
import { addOnOptions } from "../../constants";
import AddOnOptions from "./AddOnOptions";

interface QuantityProps {
    id: string;
    price: number;
    name: string;
}

const Quantity = ({ id, price, name }: QuantityProps) => {

    const dispatch = useDispatch();
    const [orderCount, setOrderCount] = useState<number>(1);
    const [selectedAddOn, setSelectedAddOn] = useState<string>(addOnOptions[0].name);

    const addOnReference = addOnOptions.reduce((acc, addOn) => {
        acc[addOn.name] = addOn;
        return acc;
    }, {} as Record<string, AddOnItem>);

    return(
        <div className="flex gap-5">
            <div className="mt-5">
            <AddOnOptions selectedAddOn={selectedAddOn} setSelectedAddOn={setSelectedAddOn} />
            </div>
            <div>
            <div className="pt-5 flex">
              <button onClick={()=> 
                setOrderCount(orderCount - 1)} className="bg-gray-300 px-2 rounded-l-lg" 
                disabled={orderCount <= 1}>-</button>
              <span className="bg-gray-200 px-7"> {orderCount}
              </span>
              <button 
            onClick={()=> setOrderCount(orderCount + 1)} className="bg-gray-300 px-2 rounded-r-lg">+</button>
           </div>
            <button className="bg-blue px-4 py-2 rounded-lg mt-2" disabled={orderCount === 0} onClick={() => {dispatch(addItem({
            id,
            name,
            itemPrice: price,
            totalPrice: price * orderCount + (addOnReference[selectedAddOn]?.price || 0),
            quantity: orderCount,
            addOn: addOnReference[selectedAddOn]
            }))}}>
                <span className="text-white">Add to Cart</span>
            </button>
            </div>
        </div>
    )
}

export default Quantity;