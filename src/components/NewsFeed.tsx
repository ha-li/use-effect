import { useMyOwnHook } from '../hooks/useMyOwnHook';
import { useState } from 'react';
import data from '../data/newsfeeds.json'

export function NewsFeed() {
  const posters = useMyOwnHook();
  // const [posts, setPosts] = useState(data);

  return (
    <>
      <h1>Using my own hooks</h1>
      { posters.map ((post, i) => (
        <h4 key={i}>{post.title}</h4>
      ))
      }
    </>
  );
}