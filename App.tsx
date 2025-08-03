import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './src/services/react-query'
import { AppNavigator } from './src/navigations'

import "./global.css"

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppNavigator />
    </QueryClientProvider>
  )
}
