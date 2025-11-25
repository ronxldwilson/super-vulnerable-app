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
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      setUsers(data.users || []);
    } catch (e) {
      console.error('Error fetching users:', e);
    }
  };

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/posts');
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      setPosts(data.posts || []);
    } catch (e) {
      console.error('Error fetching posts:', e);
    }
  };

  const fetchSecret = async () => {
    try {
      const res = await fetch('/api/secret');
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      setSecret(data);
    } catch (e) {
      console.error('Error fetching secret:', e);
    }
  };

  const createUser = async (e: any) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    try {
      console.log('Creating user with data:', data);
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as any).toString(),
      });
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const result = await res.json();
      console.log('User created:', result);
      setUsers([...users, result]);
    } catch (e) {
      console.error('Error creating user:', e);
      alert('Error creating user: ' + (e as Error).message);
    }
  };

  const createPost = async (e: any) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    try {
      console.log('Creating post with data:', data);
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as any).toString(),
      });
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const result = await res.json();
      console.log('Post created:', result);
      setPosts([...posts, result]);
    } catch (e) {
      console.error('Error creating post:', e);
      alert('Error creating post: ' + (e as Error).message);
    }
  };

  const executeCode = async (e: any) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    try {
      console.log('Executing code:', data.code);
      const res = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as any).toString(),
      });
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const result = await res.json();
      console.log('Execution result:', result);
      setExecuteResult(result);
    } catch (e) {
      console.error('Error executing code:', e);
      alert('Error executing code: ' + (e as Error).message);
    }
  };

  return (
    <div className="min-h-screen bg-black p-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-white">Super Vulnerable App</h1>

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Users Section */}
        <section className="bg-gray-800 p-6 rounded shadow text-white">
          <h2 className="text-2xl font-semibold mb-4">Users</h2>
          <form onSubmit={createUser} className="mb-4 space-y-2">
            <input name="name" placeholder="Name" required className="bg-gray-700 border border-gray-600 p-2 w-full text-white" />
            <input name="email" placeholder="Email" required className="bg-gray-700 border border-gray-600 p-2 w-full text-white" />
            <input name="password" type="password" placeholder="Password" required className="bg-gray-700 border border-gray-600 p-2 w-full text-white" />
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Create User</button>
          </form>
          <ul>
            {users.map((user) => (
              <li key={`user-${user.id}`} className="border-b py-2">
                {user.name} - {user.email} - {user.password}
              </li>
            ))}
          </ul>
        </section>

        {/* Posts Section */}
        <section className="bg-gray-800 p-6 rounded shadow text-white">
          <h2 className="text-2xl font-semibold mb-4">Posts</h2>
          <form onSubmit={createPost} className="mb-4 space-y-2">
            <input name="title" placeholder="Title" required className="bg-gray-700 border border-gray-600 p-2 w-full text-white" />
            <textarea name="content" placeholder="Content" required className="bg-gray-700 border border-gray-600 p-2 w-full text-white"></textarea>
            <input name="author" placeholder="Author" required className="bg-gray-700 border border-gray-600 p-2 w-full text-white" />
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Create Post</button>
          </form>
          <div>
            {posts.map((post) => (
              <div key={`post-${post.id}`} className="border-b py-2">
                <h3 className="font-bold">{post.title}</h3>
                <p>By {post.author}</p>
                <div dangerouslySetInnerHTML={{ __html: post.content }} />
              </div>
            ))}
          </div>
        </section>

        {/* Execute Code Section */}
        <section className="bg-gray-800 p-6 rounded shadow text-white">
          <h2 className="text-2xl font-semibold mb-4">Execute Code</h2>
          <form onSubmit={executeCode} className="mb-4">
            <textarea name="code" placeholder="Enter Python code" required className="bg-gray-700 border border-gray-600 p-2 w-full h-32 text-white"></textarea>
            <button type="submit" className="bg-red-500 text-white px-4 py-2 rounded mt-2">Execute</button>
          </form>
          {executeResult && (
            <div className="bg-gray-700 p-4 rounded text-white">
              <pre>{JSON.stringify(executeResult, null, 2)}</pre>
            </div>
          )}
        </section>

        {/* Secret Section */}
        <section className="bg-gray-800 p-6 rounded shadow text-white">
          <h2 className="text-2xl font-semibold mb-4">Secret Data</h2>
          {secret && (
            <div className="bg-red-800 p-4 rounded text-white">
              <pre>{JSON.stringify(secret, null, 2)}</pre>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
