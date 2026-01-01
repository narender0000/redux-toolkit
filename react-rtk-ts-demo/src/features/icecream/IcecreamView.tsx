import { useAppSelector, useAppDispatch } from "../../app/hooks";
import { ordered, restocked } from "./iceCreamSlice";
import { useState } from "react";
export const IcecreamView = () => {
  const [value, setValue] = useState(1);
  const numOfIceCreams = useAppSelector(
    (state) => state.iceCream.numOfIceCreams
  );
  const dispatch = useAppDispatch();
  return (
    <div>
      <h2>Number of iCE CREAMS - {numOfIceCreams}</h2>
      <button onClick={() => dispatch(ordered())}>order Ice cream</button>
      <input
        type="number"
        value={value}
        onChange={(e) => setValue(parseInt(e.target.value))}
      />
      <button onClick={() => dispatch(restocked(value))}>
        restock Ice cream
      </button>
    </div>
  );
};
