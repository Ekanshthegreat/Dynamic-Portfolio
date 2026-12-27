import React from "react";
import { Container, styled, useTheme } from "@mui/material";
import avatar from "../assets/ekansh.jpg";
import Navbar from "./Navbar";
import Hero from "./sections/Hero";
import "../folio.css";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import ResearchSection from "./sections/Research";
import Hobbies from "./sections/Hobbies";
import Footer from "./sections/Footer";
const MainPage = styled("main")(({ theme }) => ({
  backgroundColor: theme.palette.background.main,
  color: theme.palette.textMain.main,
  overflow: "hidden",
}));
const MainContainer = styled(Container)({ maxWidth: "1600px" });
export default function Main() {
  const theme = useTheme();
  return (
    <>
      <Navbar />
      <MainPage id="main-content" tabIndex={-1}>
        <MainContainer>
          <div
            className="folio"
            style={{
              "--muted": theme.palette.textSecondary.main,
              "--wash": theme.palette.backgroundSecondary.main + "15",
            }}
          >
            <Hero img={avatar} />
            <ResearchSection />
            <Projects />
            <Experience />
          </div>
          <Hobbies />
          <Footer />
        </MainContainer>
      </MainPage>
    </>
  );
}
