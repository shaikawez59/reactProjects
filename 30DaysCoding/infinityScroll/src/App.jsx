import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const loader = useRef(null);

  async function fetchMoreItems(page) {
    const data = await new Promise((resolve) => {
      setTimeout(() => {
        const newItems = Array.from({ length: 10 }, (_, i) => {
          return `Item ${(page - 1) * 10 + i + 1}`;
        });
        resolve(newItems);
      }, 1000);
    });
    return data;
  }

  const fetchItems = useCallback(async () => {
    const newItems = await fetchMoreItems();
    setItems((prevItems) => {
      return [...prevItems, ...newItems];
    });
    setHasMore(newItems.length > 0);
  }, [page]);

useEffect(() => { 
  fetchItems();
 },[fetchItems])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prev) => {
            return prev + 1;
          });
        }
      },
      { threshold: 1.0 }
    );
    if (loader.current) {
      observer.observe(loader.current);
    }
    return () => {
      if (loader.current) {
        observer.unobserve(loader.current);
      }
    };
  }, [hasMore]);

  return (
    <>
      <ul>
        {items.map((item, i) => {
          return <li key={i}>{item}</li>;
        })}
      </ul>
      <div ref={loader} className="loader">
        {hasMore ? "Loading More items" : "No more items left"}
      </div>
    </>
  );
}

export default App;
