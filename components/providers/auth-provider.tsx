"use client"

import { createContext, useCallback, useContext, useMemo, useState } from "react"
import { accounts, registerStudent, type UserAccount } from "@/lib/data"

export type RegistrationInput = {
  name: string
  email: string
  phone: string
  gender: "Male" | "Female"
  course: string
  year: number
  guardian: string
  guardianPhone: string
}

type AuthContextValue = {
  user: UserAccount | null
  login: (email: string) => boolean
  loginAs: (user: UserAccount) => void
  register: (input: RegistrationInput) => { ok: boolean; error?: string }
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserAccount | null>(null)

  const login = useCallback((email: string) => {
    const match = accounts.find(
      (a) => a.email.toLowerCase() === email.trim().toLowerCase(),
    )
    if (match) {
      setUser(match)
      return true
    }
    return false
  }, [])

  const loginAs = useCallback((account: UserAccount) => setUser(account), [])
  const logout = useCallback(() => setUser(null), [])

  const register = useCallback((input: RegistrationInput) => {
    const exists = accounts.some(
      (a) => a.email.toLowerCase() === input.email.trim().toLowerCase(),
    )
    if (exists) {
      return { ok: false, error: "An account with this email already exists." }
    }
    const account = registerStudent(input)
    setUser(account)
    return { ok: true }
  }, [])

  const value = useMemo(
    () => ({ user, login, loginAs, register, logout }),
    [user, login, loginAs, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
