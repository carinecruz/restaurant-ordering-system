import { FoodItem } from "../../store/menuSlice";
import { capitalize } from "../../utils";
import Quantity from "./Quantity";

interface SectionProps {
    name: string;
    contents: Array<FoodItem>;
}

const Section = ({ name, contents }: SectionProps) => {

    return  (
    <div className="p-5">
        <h1 className="text-blue font-semibold text-lg pb-2">{capitalize(name)}</h1>
        {contents.map(({name, id, price, description, image})=>
    (<div key={id} className="border border-gray-300 p-4 rounded-lg flex gap-4 w-full">
        <div>
            <img src={image} alt={name} className="w-[200px] h-[200px] object-cover rounded-lg"/>
        </div>
        <div className="w-full">
            <h2 className="font-bold text-[20px]">{capitalize(name)}</h2>
            <p>{`₱ ${price}`}</p>
            <br/>
            <p>{description}</p>
            <div className="pt-3 flex justify-end" >
                <Quantity {...{price, name, id}} />
            </div>
        </div>
    </div>)
    )}
</div>)
}

export default Section;