import axios from "axios";
import { useEffect, useState } from "react";

export default function useFetch(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  //  
  // fetching data
  // custome hooke 
  // error handling

  useEffect(() => {
    const fetchData = async (url) => {
      try {
        const response = await axios.get(url);
        setData(response.data);
        setError("");
        setLoading(false);
      } catch (err) {
        setData([]);
        setLoading(false);
        setError(err.message);
      }/* finally {
        setLoading(false);
      }*/
    };

    fetchData(url);
  }, [url]);

  return { data, loading, error };
}
