import posts from '../content/blog/posts.json';

export const SITE = 'https://www.abdulkaium.com';

export function getPosts() {
  return posts;
}

export function getPost(slug) {
  return posts.find((p) => p.slug === slug) || null;
}
