import { type MenuList } from "../../store/menuSlice"
import Section from "./Section";

interface Props {
    items: MenuList
}

const  Menu = ({items}: Props) => {
    
    const categories = Object.keys(items);

    return (
        <div className="p-24 bg-[#E8E2DB] w-[75%] rounded-lg my-4">
            <h1 className="text-[40px] text-center">Menu</h1>
            {categories.map(categoryName => <Section key={categoryName} name={categoryName} contents={items[categoryName]} />)
            }
        </div>
    )
}

export default Menu;