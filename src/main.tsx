import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { HeroUIProvider, ToastProvider } from '@heroui/react'
import { RouterProvider } from "react-router/dom";
import router from './routes/index.ts'
import { PageLoader } from './components/PageLoader.tsx';
import { ThemeProvider } from './hooks/ThemeProvider.tsx';
import { TanStackDevtools } from '@tanstack/react-devtools'
import { tableDevtoolsPlugin } from '@tanstack/react-table-devtools'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 60_000,
    },
    mutations: {
      retry: 2,
    },
  },
});


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HeroUIProvider>
      <ToastProvider />
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <Suspense fallback={<PageLoader />}>
            <RouterProvider router={router} />
          </Suspense>
          <TanStackDevtools plugins={[tableDevtoolsPlugin()]} />
        </ThemeProvider>
      </QueryClientProvider>
    </HeroUIProvider>
  </StrictMode>,
)
