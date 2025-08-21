"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      placeholderData: keepPreviousData,
    },
  },
});

function keepPreviousData<TData>(
  previousData: TData | undefined,
): TData | undefined {
  return previousData;
}

type RecoilProviderProps = {
  children: React.ReactNode;
};

export const TanstackQueryProvider = ({ children }: RecoilProviderProps) => {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};
