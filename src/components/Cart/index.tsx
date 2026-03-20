import { useAppSelector } from "../../store/hooks";

const Cart = () => {

    const {cart, total} = useAppSelector(state => state.order);

    return (
        <div className="bg-background h-screen w-full flex flex-col items-center pt-10">
            <div className="bg-white w-[75%] rounded-lg p-8">

            <h2 className="text-center text-3xl font-bold underline">My Cart</h2>
            {cart.length === 0 ? (
                <p className="text-center text-gray-500">Your cart is empty.</p>
            ) : (
                <ul className="space-y-4">
                    {cart.map((item) => (
                        <li key={item.id} className="flex justify-between items-center border-b pb-4">
                            <div>
                                <h3 className="font-bold">{item.name}</h3>
                                <span>Add On:</span>
                                <span>{item.addOn?.name || 'None'}</span>
                                <p className="text-gray-600">Total: ${item.totalPrice.toFixed(2)}</p>
                            </div>
                            <span className="bg-gray-200 px-3 py-1 rounded-full">{item.quantity}</span>
                        </li>
                    ))}
                </ul>
            )}
            <div className="flex justify-center gap-5 mt-6">
                <button>Clear</button>
                <button>Checkout</button>
            </div>
            </div>
            
        </div>
    )
}

export default Cart