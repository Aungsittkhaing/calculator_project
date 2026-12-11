import { useEffect, useState } from "react";

import "./index.css";
const App = () => {
  const [posts, setPosts] = useState([]);

  const fetchData = async () => {
    let data = await fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .catch((err) => console.log(err.message));
    console.log(data);
    setPosts(data);
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div className="">
      {/* <h1>Posts</h1> */}
      {posts.map((post) => {
        return <li key={post.id}>{post.title}</li>;
      })}
    </div>
  );
};

export default App;
