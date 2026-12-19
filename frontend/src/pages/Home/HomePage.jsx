import { useEffect, useState } from "react";
import { api } from "../../services/api";
import ResearchTicker from "./components/ResearchTicker";
import WhatWouldYouLikeToExploreSection from "./components/HomePageWhatWouldYouLikeToExploreSection";
import AGrowingAcademicResearchDatasetSection from "./components/HomePageAGrowingAcademicResearchDatasetSection";
import Section6Section from "./components/HomePageSection6Section";
import { WorkflowCarousel, ServiceCards, IntroVideo, UniversityMap, ExploreCards } from "./components/LandingExperience";

export default function HomePage() {
  const [overview, setOverview] = useState({ loading: true });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    api.get("/dashboard/overview", { signal: controller.signal })
      .then(({ data }) => { if (!controller.signal.aborted) setOverview({ data }); })
      .catch(() => { if (!controller.signal.aborted) setOverview({ error: true }); });
    return () => controller.abort();
  }, [attempt]);
  function retryOverview() {
    setOverview({ loading: true });
    setAttempt(value => value + 1);
  }
  return <main className="rc-landing">
    <WhatWouldYouLikeToExploreSection />
    <WorkflowCarousel />
    <ResearchTicker />
    <IntroVideo />
    <ServiceCards />
    <ExploreCards />
    <AGrowingAcademicResearchDatasetSection overview={overview} onRetry={retryOverview} />
    <UniversityMap />
    <Section6Section />
  </main>;
}
