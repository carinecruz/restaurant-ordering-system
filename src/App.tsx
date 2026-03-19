import { useDispatch } from "react-redux";
import { fetchMenu } from "./store/menuSlice";
import { useEffect } from "react";
import { AppDispatch } from "./store/store";
import { useAppSelector } from "./store/hooks"; 
import Menu from "./components/Menu";

function App() {

  const dispatch = useDispatch<AppDispatch>();
  // const {items, status} = useSelector<TypedUseSelectorHook<RootState>>(state => state.menu)
  const {items, status} = useAppSelector(state => state.menu)

  useEffect(()=>{
    dispatch(fetchMenu())
  },[dispatch])

  if (status === 'loading') return <p>Loading...</p>

  return (
    <div className="App">
      {/* add header */}
      <p>My Restaurant Menu</p>
      <Menu items={items}/>
    </div>
  );
}

export default App;
