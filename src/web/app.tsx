import { Route, Switch, useLocation } from "wouter";
import { useEffect } from "react";
import Index from "./pages/index";
import ProductsPage from "./pages/products";
import ProductDetail from "./pages/product-detail";
import AboutPage from "./pages/about";
import ContactPage from "./pages/contact";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";
import { ThemeProvider } from "./components/theme-provider";
import ScrollToTop from "./components/ScrollToTop";

function ScrollReset() {
  const [location] = useLocation();
  useEffect(() => {
    // Only scroll to top for non-product-detail pages
    if (!location.startsWith("/products/")) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location]);
  return null;
}

function App() {
  return (
    <ThemeProvider>
      <Provider>
        <ScrollReset />
        <Switch>
          <Route path="/" component={Index} />
          <Route path="/products" component={ProductsPage} />
          <Route path="/products/:slug" component={ProductDetail} />
          <Route path="/about" component={AboutPage} />
          <Route path="/contact" component={ContactPage} />
        </Switch>
        <ScrollToTop />
        {import.meta.env.DEV && <AgentFeedback />}
        {<RunableBadge />}
      </Provider>
    </ThemeProvider>
  );
}

export default App;
