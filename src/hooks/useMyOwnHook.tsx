import { useState, useEffect } from 'react';
import data from '../data/newsfeeds.json'

// This is an example of a custom hook
// It is added as a tsx file.

// It can also use any react component.
type PostItem = {
  title: string;
  body: string;
}
type Post = {
  posts: PostItem[]
}

export const useMyOwnHook = () => {
  
  const [posts, setPosts] = useState<Post>(data);
  //const addPost = post => setPosts(allPosts => [post, ...allPosts]);

  useEffect( () => {
    console.log(`logging posts titles`)
    posts.map ( post => console.log(`${post.title}`))
  }, [])

  useEffect( () => {
    console.log('welcome chime')
  }, [])

  return data;
}