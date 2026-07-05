"use client"

import { useState } from "react"
import { Building2, ShieldCheck, GraduationCap, ArrowRight, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { accounts } from "@/lib/data"
import { useAuth, type RegistrationInput } from "@/components/providers/auth-provider"

const emptyForm: RegistrationInput = {
  name: "",
  email: "",
  phone: "",
  gender: "Male",
  course: "",
  year: 1,
  guardian: "",
  guardianPhone: "",
}

export function LoginScreen() {
  const { login, loginAs, register } = useAuth()
  const [mode, setMode] = useState<"login" | "register">("login")

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const [form, setForm] = useState<RegistrationInput>(emptyForm)
  const [regError, setRegError] = useState("")
  const [regSuccess, setRegSuccess] = useState(false)

  const admin = accounts.find((a) => a.role === "admin")!
  const student = accounts.find((a) => a.role === "student")!

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!login(email)) {
      setError("No account found. Try a demo account below.")
    }
  }

  function updateField<K extends keyof RegistrationInput>(key: K, value: RegistrationInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
    setRegError("")
  }

  function handleRegister(e: React.FormEvent) {
    e.preventDefault()

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setRegError("Name, email, and phone are required.")
      return
    }
    if (!form.course.trim() || !form.guardian.trim() || !form.guardianPhone.trim()) {
      setRegError("Please fill in course and guardian details.")
      return
    }

    const result = register(form)
    if (!result.ok) {
      setRegError(result.error ?? "Could not create account.")
      return
    }

    setRegSuccess(true)
    setForm(emptyForm)
  }

  function switchMode(next: "login" | "register") {
    setMode(next)
    setError("")
    setRegError("")
    setRegSuccess(false)
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-8 px-4 py-10">
      <div className="flex items-center gap-2.5">
        <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Building2 className="size-5" />
        </div>
        <span className="text-lg font-semibold tracking-tight">Hostelly</span>
      </div>

      {mode === "login" ? (
        <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6">
          <h1 className="text-balance text-xl font-semibold tracking-tight">Sign in to your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Access the hostel management dashboard.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@hostelly.edu"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setError("")
                }}
                className="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
              />
            </div>

            {error ? <p className="text-sm text-destructive">{error}</p> : null}

            <Button type="submit" size="lg" className="w-full">
              Sign in
              <ArrowRight className="size-4" />
            </Button>
          </form>

          <div className="mt-6 border-t border-border pt-4">
            <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Demo accounts
            </p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => loginAs(admin)}
                className="flex items-center gap-3 rounded-lg border border-border bg-secondary/40 p-3 text-left transition-colors hover:bg-secondary"
              >
                <ShieldCheck className="size-5 shrink-0 text-primary" />
                <span className="min-w-0">
                  <span className="block text-sm font-medium">Continue as Admin</span>
                  <span className="block truncate text-xs text-muted-foreground">{admin.email}</span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => loginAs(student)}
                className="flex items-center gap-3 rounded-lg border border-border bg-secondary/40 p-3 text-left transition-colors hover:bg-secondary"
              >
                <GraduationCap className="size-5 shrink-0 text-chart-2" />
                <span className="min-w-0">
                  <span className="block text-sm font-medium">Continue as Student</span>
                  <span className="block truncate text-xs text-muted-foreground">{student.email}</span>
                </span>
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            New student joining the hostel?{" "}
            <button
              type="button"
              onClick={() => switchMode("register")}
              className="font-medium text-primary hover:underline"
            >
              Create an account
            </button>
          </p>
        </div>
      ) : (
        <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6">
          <button
            type="button"
            onClick={() => switchMode("login")}
            className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to sign in
          </button>

          <h1 className="text-balance text-xl font-semibold tracking-tight">
            Register new student
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            For students who have newly joined the hostel.
          </p>

          {regSuccess ? (
            <div className="mt-6 rounded-lg border border-border bg-secondary/40 p-4 text-center">
              <GraduationCap className="mx-auto size-8 text-chart-2" />
              <p className="mt-2 text-sm font-medium">Account created successfully!</p>
              <p className="mt-1 text-sm text-muted-foreground">
                The student can now sign in with their registered email.
              </p>
              <Button className="mt-4 w-full" onClick={() => switchMode("login")}>
                Go to sign in
              </Button>
            </div>
          ) : (
            <form onSubmit={handleRegister} className="mt-6 flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="reg-name" className="text-sm font-medium">
                  Full name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  placeholder="Ananya Sharma"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="reg-email" className="text-sm font-medium">
                  Email
                </label>
                <input
                  id="reg-email"
                  type="email"
                  placeholder="you@hostelly.edu"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="reg-phone" className="text-sm font-medium">
                  Phone
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  placeholder="+91 98200 11223"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="reg-gender" className="text-sm font-medium">
                    Gender
                  </label>
                  <select
                    id="reg-gender"
                    value={form.gender}
                    onChange={(e) => updateField("gender", e.target.value as "Male" | "Female")}
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="reg-year" className="text-sm font-medium">
                    Year
                  </label>
                  <select
                    id="reg-year"
                    value={form.year}
                    onChange={(e) => updateField("year", Number(e.target.value))}
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
                  >
                    <option value={1}>1st Year</option>
                    <option value={2}>2nd Year</option>
                    <option value={3}>3rd Year</option>
                    <option value={4}>4th Year</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="reg-course" className="text-sm font-medium">
                  Course
                </label>
                <input
                  id="reg-course"
                  type="text"
                  placeholder="B.Tech CSE"
                  value={form.course}
                  onChange={(e) => updateField("course", e.target.value)}
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="reg-guardian" className="text-sm font-medium">
                  Guardian name
                </label>
                <input
                  id="reg-guardian"
                  type="text"
                  placeholder="Rakesh Sharma"
                  value={form.guardian}
                  onChange={(e) => updateField("guardian", e.target.value)}
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="reg-guardian-phone" className="text-sm font-medium">
                  Guardian phone
                </label>
                <input
                  id="reg-guardian-phone"
                  type="tel"
                  placeholder="+91 98111 22334"
                  value={form.guardianPhone}
                  onChange={(e) => updateField("guardianPhone", e.target.value)}
                  className="h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
                />
              </div>

              {regError ? <p className="text-sm text-destructive">{regError}</p> : null}

              <Button type="submit" size="lg" className="w-full">
                Create account
                <ArrowRight className="size-4" />
              </Button>
            </form>
          )}
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        Hostelly · Demo build with mock data
      </p>
    </div>
  )
}