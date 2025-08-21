"use client";

import { AuthProvider } from "@/context/auth-provider";
import { RecoilProvider } from "@/context/recoil-provider";
import { TanstackQueryProvider } from "@/context/tanstack-query-provider";

type ContextProviderProps = {
  children: React.ReactNode;
};

export const ContextProvider = ({ children }: ContextProviderProps) => {
  return (
    <TanstackQueryProvider>
      <RecoilProvider>
        <AuthProvider>{children}</AuthProvider>
      </RecoilProvider>
    </TanstackQueryProvider>
  );
};
