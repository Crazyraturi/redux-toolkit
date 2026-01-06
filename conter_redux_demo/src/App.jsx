import React,{useState} from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { decrement, increment, incrementByAmount } from './features/counterSlice'

const App = () => {
  const dispatch = useDispatch()

  const count = useSelector((state) => state.counter.value)
  
  const [num, setnum] = useState(5)
  
  return (
    <div>
      <h1>{count}</h1>
      <button
        onClick={() => {
          dispatch(increment());
        }}>
        Increment
      </button>
      <button
        onClick={() => {
          dispatch(decrement()); 
        }}>
        Decrement
      </button>

      <button
        onClick={() => {
          dispatch(incrementByAmount(Number(num)));
        }}>
        increase by amount
      </button>
      <input type="number" value={num} onChange={(e)=>setnum(e.target.value)} />
    </div>
  );
}

export default App