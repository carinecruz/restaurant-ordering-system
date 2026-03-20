import { useDispatch } from "react-redux";
import { fetchMenu } from "./store/menuSlice";
import { useEffect } from "react";
import { AppDispatch } from "./store/store";
import { useAppSelector } from "./store/hooks"; 
import Menu from "./components/Menu";

function App() {

  const dispatch = useDispatch<AppDispatch>();
  const {items, status} = useAppSelector(state => state.menu)

  useEffect(()=>{
    dispatch(fetchMenu())
  },[dispatch])

  if (status === 'loading') return <p>Loading...</p>

  return (
    <div className="h-full w-full">
      <div className="bg-[#547792] flex justify-center">
        <Menu items={items}/>
      </div>
    </div>
  );
}

export default App;
