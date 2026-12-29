/* eslint-disable react/prop-types -- Legacy values may be strings or existing React nodes. */
import React from 'react';
import SolusIcon from './SolusIcon';
import glyphs from './glyphs';
import artwork from './artwork';

export default function SolusGlyph({ value, ...props }) {
  if (typeof value !== 'string') return value;
  const name = glyphs[value] || (artwork[value] ? value : null);
  return name ? <SolusIcon name={name} fontSize="inherit" {...props} /> : value;
}
