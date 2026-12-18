import { useState, useEffect } from "react";
import useFetch from "../hookes/useFetch.jsx";
import { BarLoader } from "react-spinners";
function Counter() {
  const [count, setCount] = useState(0);
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/posts"
  );
  const isLoggedIn = true;

  useEffect(() => {
    document.title = `you have counted ${count} times`;
  }, [count]);

  if (loading) {
    return <BarLoader color="red" width={700} />;
  }

  if (error !== "") {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      {isLoggedIn ? <p>Welcome back</p> : <p>Baba go login</p>}
      {isLoggedIn && <p>Welcome back</p>}

      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>Add</button>
      <button onClick={() => setCount(count - 1)}>Sub</button>
      <ul>
        {data.slice(0, 5).map((post) => (
          <li key={post.id}>
            {post.title}
          </li>
        ))}</ul>
    </div>
  );
}

export default Counter;
