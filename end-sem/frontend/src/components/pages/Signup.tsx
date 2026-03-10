import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiClient } from "@/lib/axios-instance";

interface SignupResponse {
  message: string;
  user: {
    id: number;
    email: string;
    name: string;
  };
}

export function Signup() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleClick() {
    setIsLoading(true);
    setErrorMessage("");
    console.log("signup page")

    try {
      await apiClient.post<SignupResponse>("/auth/signup", {
        name,
        email,
        password,
      });

      navigate("/signin");
    } catch {
      setErrorMessage("Signup failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-md space-y-4">
      <h1 className="text-2xl font-semibold">Signup</h1>

      <input
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Name"
        className="w-full rounded border p-2"
      />

      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Email"
        className="w-full rounded border p-2"
      />

      <input
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        placeholder="Password"
        className="w-full rounded border p-2"
      />

      <button
        type="button"
        onClick={handleClick}
        disabled={isLoading}
        className="rounded bg-black px-4 py-2 text-white disabled:opacity-60 cursor-pointer"
      >
        {isLoading ? "Signing up..." : "Signup"}
      </button>

      {errorMessage && (
        <p className="text-sm text-red-600">{errorMessage}</p>
      )}
    </section>
  );
}
