'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [users, setUsers] = useState<any[]>([]);
  const [posts, setPosts] = useState<any[]>([]);
  const [executeResult, setExecuteResult] = useState<any>(null);
  const [secret, setSecret] = useState<any>(null);

  useEffect(() => {
    fetchUsers();
    fetchPosts();
    fetchSecret();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/users');
      const data = await res.json();
      setUsers(data.users || []);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/posts');
      const data = await res.json();
      setPosts(data.posts || []);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchSecret = async () => {
    try {
      const res = await fetch('/api/secret');
      const data = await res.json();
      setSecret(data);
    } catch (e) {
      console.error(e);
    }
  };

  const createUser = async (e: any) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as any).toString(),
      });
      const result = await res.json();
      setUsers([...users, result]);
    } catch (e) {
      console.error(e);
    }
  };

  const createPost = async (e: any) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as any).toString(),
      });
      const result = await res.json();
      setPosts([...posts, result]);
    } catch (e) {
      console.error(e);
    }
  };

  const executeCode = async (e: any) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    try {
      const res = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as any).toString(),
      });
      const result = await res.json();
      setExecuteResult(result);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Super Vulnerable App</h1>

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Users Section */}
        <section className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-semibold mb-4">Users</h2>
          <form onSubmit={createUser} className="mb-4 space-y-2">
            <input name="name" placeholder="Name" required className="border p-2 w-full" />
            <input name="email" placeholder="Email" required className="border p-2 w-full" />
            <input name="password" type="password" placeholder="Password" required className="border p-2 w-full" />
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Create User</button>
          </form>
          <ul>
            {users.map((user) => (
              <li key={user.id} className="border-b py-2">
                {user.name} - {user.email} - {user.password}
              </li>
            ))}
          </ul>
        </section>

        {/* Posts Section */}
        <section className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-semibold mb-4">Posts</h2>
          <form onSubmit={createPost} className="mb-4 space-y-2">
            <input name="title" placeholder="Title" required className="border p-2 w-full" />
            <textarea name="content" placeholder="Content" required className="border p-2 w-full"></textarea>
            <input name="author" placeholder="Author" required className="border p-2 w-full" />
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Create Post</button>
          </form>
          <div>
            {posts.map((post) => (
              <div key={post.id} className="border-b py-2">
                <h3 className="font-bold">{post.title}</h3>
                <p>By {post.author}</p>
                <div dangerouslySetInnerHTML={{ __html: post.content }} />
              </div>
            ))}
          </div>
        </section>

        {/* Execute Code Section */}
        <section className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-semibold mb-4">Execute Code</h2>
          <form onSubmit={executeCode} className="mb-4">
            <textarea name="code" placeholder="Enter Python code" required className="border p-2 w-full h-32"></textarea>
            <button type="submit" className="bg-red-500 text-white px-4 py-2 rounded mt-2">Execute</button>
          </form>
          {executeResult && (
            <div className="bg-gray-200 p-4 rounded">
              <pre>{JSON.stringify(executeResult, null, 2)}</pre>
            </div>
          )}
        </section>

        {/* Secret Section */}
        <section className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-semibold mb-4">Secret Data</h2>
          {secret && (
            <div className="bg-yellow-200 p-4 rounded">
              <pre>{JSON.stringify(secret, null, 2)}</pre>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
