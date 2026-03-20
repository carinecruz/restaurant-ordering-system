import { addOnOptions } from "../../constants"

interface AddOnOptionsProps {
    selectedAddOn: string;
    setSelectedAddOn: (addOn: string) => void;
}

const AddOnOptions = ({ selectedAddOn, setSelectedAddOn }: AddOnOptionsProps) => {
    return <select name="add-ons" value={selectedAddOn} onChange={(e) => setSelectedAddOn(e.target.value)}>{addOnOptions.map((option) => (
                <option key={option.name} value={option.id}>
                    {option.name} (+₱ {option.price.toFixed(2)})
                </option>
            ))}</select>
}

export default AddOnOptions