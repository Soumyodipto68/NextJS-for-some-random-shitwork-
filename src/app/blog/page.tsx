export default function Blog() {
  const posts: { id: number; title: string; excerpt: string }[] = [
    { id: 1,
      title: "First Post",
      excerpt: "This is the excerpt for the first post.",
    },
    {
      id: 2,
      title: "Second Post",
      excerpt: "This is the excerpt for the second post.",
    },
    {
      id: 3,
      title: "Third Post",
      excerpt: "This is the excerpt for the third post.",
    },
  ]
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          This is the blog page.
        </h1>
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          {posts.map((post) => (
            <div key={post.id} className="border-b border-gray-200 py-4 w-full">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-zinc-50">
                {post.title}
              </h2>
              <p className="text-gray-600 dark:text-zinc-400">{post.excerpt}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}