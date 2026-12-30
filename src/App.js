import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { ThemeContext } from "./ThemeContext";
import Main from "./components/Main";
import NotFound404 from "./components/NotFound404";
import DetailLayout from "./components/DetailLayout";
import Research from "./pages/Research";
import StateValidity from "./pages/StateValidity";
import Mercury from "./pages/Mercury";
import NodeAI from "./pages/NodeAI";
import Mentral from "./pages/Mentral";
import { lightTheme, darkTheme } from "./Theme";
import {
  Placebo,
  Walk,
  Costs,
  Tails,
  Pairing,
  Months,
  Clusters,
} from "./pages/Series";
import Blogs from "./pages/Blogs";
import Weighting from "./pages/Weighting";
import StrataDB from "./pages/StrataDB";
import pages from "./content/pages.json";
function PageMetadata() {
  const location = useLocation();
  useEffect(() => {
    const route = location.pathname.replace(/\/$/, "") || "/";
    const meta = pages[route];
    document.title = `${meta?.title || "Page not found"} | Ekansh Chawla`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", meta?.description || "Page not found.");
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", `https://dynamic-portfolio-pi.vercel.app${route}`);
    if (location.hash) {
      requestAnimationFrame(() =>
        document
          .getElementById(decodeURIComponent(location.hash.slice(1)))
          ?.scrollIntoView(),
      );
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);
  return null;
}
export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <ThemeProvider theme={theme === "light" ? lightTheme : darkTheme}>
        <CssBaseline />
        <BrowserRouter>
          <PageMetadata />
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <Routes>
            <Route
              path="/notes/tails"
              element={
                <DetailLayout>
                  <Tails />
                </DetailLayout>
              }
            />
            <Route
              path="/notes/pairing"
              element={
                <DetailLayout>
                  <Pairing />
                </DetailLayout>
              }
            />
            <Route
              path="/notes/months"
              element={
                <DetailLayout>
                  <Months />
                </DetailLayout>
              }
            />
            <Route
              path="/notes/clusters"
              element={
                <DetailLayout>
                  <Clusters />
                </DetailLayout>
              }
            />
            <Route
              path="/notes/costs"
              element={
                <DetailLayout>
                  <Costs />
                </DetailLayout>
              }
            />
            <Route
              path="/notes/walk-forward"
              element={
                <DetailLayout>
                  <Walk />
                </DetailLayout>
              }
            />
            <Route
              path="/notes/placebo"
              element={
                <DetailLayout>
                  <Placebo />
                </DetailLayout>
              }
            />
            <Route
              path="/blogs"
              element={
                <DetailLayout>
                  <Blogs />
                </DetailLayout>
              }
            />
            <Route
              path="/projects/stratadb"
              element={
                <DetailLayout>
                  <StrataDB />
                </DetailLayout>
              }
            />
            <Route
              path="/notes/backtest-weighting"
              element={
                <DetailLayout>
                  <Weighting />
                </DetailLayout>
              }
            />
            <Route path="/" element={<Main />} />
            <Route
              path="/research/state-validity"
              element={
                <DetailLayout>
                  <StateValidity />
                </DetailLayout>
              }
            />
            <Route
              path="/research"
              element={
                <DetailLayout>
                  <Research />
                </DetailLayout>
              }
            />
            <Route
              path="/projects/mercury"
              element={
                <DetailLayout>
                  <Mercury />
                </DetailLayout>
              }
            />
            <Route
              path="/projects/nodeai"
              element={
                <DetailLayout>
                  <NodeAI />
                </DetailLayout>
              }
            />
            <Route
              path="/projects/mentral"
              element={
                <DetailLayout>
                  <Mentral />
                </DetailLayout>
              }
            />
            <Route path="*" element={<NotFound404 />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}
