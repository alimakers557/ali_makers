"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { CartProvider } from "@/context/CartContext";
import { getQueryClient } from "@/lib/get-query-client";

export default function Providers({ children }) {
  // Shared factory: fresh client per request on the server, singleton in the
  // browser. Required for the server-prefetch + HydrationBoundary SSR pattern.
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>{children}</CartProvider>
    </QueryClientProvider>
  );
}
