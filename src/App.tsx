import { ThemeProvider } from "styled-components";
import Header from "./header/header";
import LinkNavigate from "./components/links";
import Theme from "./theme";
import { GlobalStyles } from "./theme/global";

function App() {

  return (
    <ThemeProvider theme={Theme}>
      <GlobalStyles/>
    <div>
      <Header/>
      <LinkNavigate/>
    </div>
    </ThemeProvider>
  );
}

export default App;
