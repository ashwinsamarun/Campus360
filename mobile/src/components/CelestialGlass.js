import React from 'react';
import GlassCard from './GlassCard';

/**
 * Semantic Celestial Glass card presets built directly on GlassCard
 * to enforce hybrid glass hierarchy without duplicating blur/border logic.
 */

export function GlassHeroCard(props) {
  return <GlassCard variant="hero" {...props} />;
}

export function GlassMetricCard(props) {
  return <GlassCard variant="metric" {...props} />;
}

export function GlassInfoCard(props) {
  return <GlassCard variant="info" {...props} />;
}

export function GlassListCard(props) {
  return <GlassCard variant="list" {...props} />;
}

export function GlassActionTile(props) {
  return <GlassCard variant="action" {...props} />;
}

export function GlassAlertCard({ tone = 'warning', ...props }) {
  return <GlassCard variant="alert" tone={tone} {...props} />;
}

export function GlassProgressCard(props) {
  return <GlassCard variant="progress" {...props} />;
}
