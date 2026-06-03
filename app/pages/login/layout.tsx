'use client'

import { ReactNode } from "react"
import { GoogleOAuthProvider } from "@react-oauth/google"

interface LoginLayoutProps {
  children: ReactNode
}

export default function LoginLayout({ children }: LoginLayoutProps) {
  return (
    <GoogleOAuthProvider clientId="783080741570-tkk5ajgc37b0od0hnsmatni6v5mbuog7.apps.googleusercontent.com">
      {children}
    </GoogleOAuthProvider>
  )
}
