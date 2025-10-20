import '@mantine/core/styles.css';
import { MantineProvider, createTheme } from '@mantine/core';
import { LoginPage } from './LoginPage';

const theme = createTheme({
  primaryColor: 'blue',
  defaultRadius: 'md',
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
});

function App() {
  return (
    <MantineProvider theme={theme}>
      <LoginPage />
    </MantineProvider>
  );
}

export default App;
