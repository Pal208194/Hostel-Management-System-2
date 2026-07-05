"use client"

import { AuthProvider, useAuth } from "@/components/providers/auth-provider"
import { LoginScreen } from "@/components/auth/login-screen"
import { AppShell } from "@/components/app-shell"

function Gate() {
  const { user } = useAuth()
  return user ? <AppShell /> : <LoginScreen />
}

export default function Page() {
  return (
    <AuthProvider>
      <Gate />
    </AuthProvider>
  )
}
