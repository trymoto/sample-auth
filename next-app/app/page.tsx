"use client"

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const router = useRouter()
  const [data, setData] = useState<{ username: string } | null>(null)
  const [token, setToken] = useState<string | null>(null)

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login")
      return;
    }

    const fetchData = async () => {
      const response = await fetch('http://localhost:5145/auth/user', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (!response.ok && response.status === 401) {
        localStorage.removeItem("username")
        localStorage.removeItem("token")
        router.push("/login")
        return;
      }

      const result = await response.json()
      setData(result)
      setToken(token)
    }

    fetchData().catch()
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("username")
    localStorage.removeItem("token")
    router.push("/login")
  }

  if (!data) {
    return null;
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-background">
      <Card className="w-full max-w-md p-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-foreground">Profile</h1>
            <p className="text-sm text-muted-foreground">Your account information</p>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-xs font-medium text-muted-foreground mb-1">Username</p>
              <p className="text-sm font-medium text-foreground break-all">{data?.username}</p>
            </div>

            <div className="p-4 bg-muted rounded-lg">
              <p className="text-xs font-medium text-muted-foreground mb-1">Token</p>
              <p className="text-xs font-mono text-foreground break-all">{token}</p>
            </div>
          </div>

          <Button onClick={handleLogout} variant="destructive" className="w-full cursor-pointer">
            Logout
          </Button>
        </div>
      </Card>
    </main>
  )
}

