import React from "react";

export default class BackgroundBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.warn("Animated background disabled:", error);
  }

  render() {
    if (this.state.failed) {
      return <div className={`visual-background-fallback ${this.props.fallbackClassName ?? ""}`} />;
    }

    return this.props.children;
  }
}
