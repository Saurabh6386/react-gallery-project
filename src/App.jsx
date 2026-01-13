import { useEffect, useState } from "react";
import Card from "./components/Card";

function App() {
  const [userdata, setUserdata] = useState([]);

  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await fetch(
      `https://picsum.photos/v2/list?page=${index}&limit=12`
    );
    const data = await response.json();
    setUserdata(data);
  };

  let printuserData = (
    <div className="text-2xl font-bold">Loading data ......</div>
  );

  if (userdata.length > 0) {
    printuserData = userdata.map((card, indx) => {
      return (
        <div key={indx}>
          <Card card={card} />
        </div>
      );
    });
  }

  useEffect(() => {
    getData();
  }, [index]);

  return (
    <div>
      <div className="flex flex-wrap h-150 gap-8 m-8 justify-center text-center items-center">
        {printuserData}
      </div>
      <div className="flex justify-center gap-6 items-center p-4">
        <button
          onClick={() => {
            if (index > 1) {
              setUserdata([]);
              setIndex(index - 1);
            }
          }}
          className="h-10 w-20 bg-amber-300 rounded text-black"
        >
          Prev
        </button>

        <p>Page No {index}</p>

        <button
          onClick={() => {
            setUserdata([]);
            setIndex(index + 1);
          }}
          className="h-10 w-20 bg-amber-300 rounded text-black"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
