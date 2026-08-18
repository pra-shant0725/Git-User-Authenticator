import axios from "axios";
import { useState, type FormEvent } from "react";

interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string | null;
  bio: string | null;
  followers: number;
  following: number;
  public_repos: number;
  html_url: string;
}
function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchUser = async (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setError("Please Enter GitHub username");
      return;
    }
    try {
      setLoading(true);
      setError("");
      setUser(null);
      const response = await axios.get<GitHubUser>(
        `https://api.github.com/users/${username.trim()}`,
      );
      setUser(response.data);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 404) {
          setError("GitHub user not found");
        } else {
          setError("Something went wrong. Please try again later.");
        }
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-md rounded-xl bg-white p-6 shadow">
        <h1 className="mb-6 text-3xl font-bold">GitHub User Search</h1>

        <form onSubmit={searchUser} className="flex gap-2">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter GitHub username"
            className="flex-1 rounded border px-3 py-2"
          />

          <button
            type="submit"
            disabled={loading}
            className="rounded bg-black px-3 py-2 text-white"
          >
            {loading ? "Loading..." : "Search"}
          </button>
        </form>

        {error && <p className="mt-4 text-red-500">{error}</p>}

        {user && (
          <div className="mt-6">
            <img
              src={user.avatar_url ?? undefined}
              alt={user.login}
              className="h-20 w-20 rounded-full"
            />

            <h2 className="mt-3 text-xl font-semibold">
              {user.name ?? user.login}
            </h2>

            <p className="mt-2 text-gray-600">
              {user.bio ?? "No bio available"}
            </p>

            <p className="mt-3">
              {user.followers} followers · {user.following} following ·{" "}
              {user.public_repos} repos
            </p>

            <a
              href={user.html_url}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block rounded bg-black px-3 py-2 text-white"
            >
              View profile
            </a>
          </div>
        )}
      </div>
    </main>
  );
}
export default App;