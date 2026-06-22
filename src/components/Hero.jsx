import React from "react";
import Lightfall from "./Lightfall";
import BackgroundBoundary from "./BackgroundBoundary";

const lightfallColors = ["#D8B779", "#B7D8FF", "#3E6C91", "#F5F2EB"];

export default function Hero({ contact }) {
  return (
    <section className="hero" id="home" aria-label="ZS前沿设计首页">
      <div className="hero__lightfall" aria-hidden="true">
        <div className="visual-background-fallback visual-background-fallback--hero" />
        <BackgroundBoundary fallbackClassName="visual-background-fallback--hero">
          <Lightfall
            dpr={1}
            colors={lightfallColors}
            backgroundColor="#050608"
            speed={0.42}
            streakCount={4}
            streakWidth={1.15}
            streakLength={1.4}
            glow={0.85}
            density={0.72}
            twinkle={0.55}
            zoom={2.7}
            backgroundGlow={0.38}
            opacity={0.92}
            mouseInteraction
            mouseStrength={0.38}
            mouseRadius={0.9}
            mouseDampening={0.18}
          />
        </BackgroundBoundary>
      </div>
      <div className="hero__ambient" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="hero__overlay" />
      <div className="container hero__inner">
        <div className="hero__meta">
          <span>Visual Design</span>
          <span>AI Design</span>
          <span>Brand Design</span>
        </div>
        <h1>
          ZS前沿设计
          <span>Build visual systems for brands moving next.</span>
        </h1>
        <div className="hero__bottom">
          <p>
            融合视觉设计、AI生成影像与品牌策略思维，通过优质的视觉呈现提升品牌影响力，帮助企业获得更多曝光与客户。
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="#projects">
              查看案例
            </a>
            <a className="button button--ghost" href="#contact">
              {contact.whatsapp}
            </a>
          </div>
        </div>
      </div>
      <a className="hero__scroll" href="#projects" aria-label="滚动到精选项目">
        <span>Scroll</span>
        <i />
      </a>
    </section>
  );
}
