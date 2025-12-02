"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { useState } from "react"

type StatusType = "idle" | "loading" | "success" | "error"

export default function LoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [status, setStatus] = useState<StatusType>("idle")
  const [message, setMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!username || !password) {
      setStatus("error")
      setMessage("Please enter both username and password")
      return
    }

    setStatus("loading")
    setMessage("Logging in...")

    fetch('http://localhost:5145/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    })
      .then(res => res.ok ? res.json() : Promise.reject(res))
      .then(data => {
        if (data) {
          localStorage.setItem("username", username)
          localStorage.setItem("token", data.token)

          setStatus("success")
          setMessage("Login successful! Redirecting...")
          setPassword("")

          setTimeout(() => {
            router.push("/")
          }, 1000)
        }
      }).catch(() => {
        setStatus("error")
        setMessage("Login failed. Please try again.")
      })
  }

  const getStatusColor = () => {
    switch (status) {
      case "success":
        return "text-green-600 dark:text-green-400"
      case "error":
        return "text-red-600 dark:text-red-400"
      case "loading":
        return "text-blue-600 dark:text-blue-400"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-background">
      <Card className="w-full max-w-md p-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-foreground">Login</h1>
            <p className="text-sm text-muted-foreground">Enter your credentials to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="username" className="text-sm font-medium text-foreground">
                Username
              </label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={status === "loading"}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-foreground">
                Password
              </label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={status === "loading"}
              />
            </div>

            <Button type="submit" className="w-full cursor-pointer" disabled={status === "loading"}>
              {status === "loading" ? "Logging in..." : "Login"}
            </Button>
          </form>

          {status !== "idle" && <div className={`text-sm font-medium text-center ${getStatusColor()}`}>{message}</div>}
        </div>
      </Card>
    </main>
  )
}

