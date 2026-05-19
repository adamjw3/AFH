import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import OfficeList from "./components/OfficeList";
import './App.css'

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <OfficeList />
    </QueryClientProvider>
  );
};

export default App;