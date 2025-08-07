"use client"

import { persistor, store } from "@/store"
import { Provider } from "react-redux"
import { PersistGate } from "redux-persist/integration/react"
import { Toaster } from "sonner"
import { AuthProvider } from "../components/providers/auth-provider"
import QueryProvider from "../components/providers/query-provider"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryProvider>
          <AuthProvider>
            {children}
            <Toaster position="top-center" />
          </AuthProvider>
        </QueryProvider>
      </PersistGate>
    </Provider>
  )
} 