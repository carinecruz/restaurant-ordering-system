import { NavLink } from "react-router";
import { quickLinks } from "../constants";
import { useAppSelector } from "../store/hooks";

const Navbar = () => {
      const {cart} = useAppSelector(state => state.order);

      const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    return (<nav className="bg-[#1A3263] p-2 flex justify-between sticky top-0 z-10">
            <h1 className="text-[#FAB95B] text-bold">My Restaurant</h1>
            <div className="flex gap-3 text-[#FAB95B]">
              {quickLinks.map((link) => (
                <NavLink key={link.path} to={link.path} className={({isActive})=>isActive ? "font-bold" : ""}>
                  {link.name === "Cart"? `${link.name} (${cartItemCount})` : link.name}
                </NavLink>
              ))}

            </div>
          </nav>)
}

export default Navbar;