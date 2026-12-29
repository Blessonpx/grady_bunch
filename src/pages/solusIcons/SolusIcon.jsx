/* eslint-disable react/prop-types -- Adapter forwards the existing public icon APIs to MUI SvgIcon. */
/* eslint-disable react-refresh/only-export-components -- Icon factories and compatibility components share this adapter. */
/* eslint no-unused-vars: ["error", { "varsIgnorePattern": "^_", "argsIgnorePattern": "^_" }] */
import React, { forwardRef } from 'react';
import SvgIcon from '@mui/material/SvgIcon';
import artwork from './artwork';

/** Renders only artwork from the supplied SOLUS pack. UI actions inherit colour. */
const SolusIcon = forwardRef(function SolusIcon(
  { name, rotate = 0, size, fontSize = 'medium', title, titleAccess, children: _children,
    strokeWidth: _strokeWidth, absoluteStrokeWidth: _absoluteStrokeWidth, ownerState: _ownerState,
    sx, style, ...props }, ref,
) {
  const asset = artwork[name];
  if (!asset) throw new Error(`Unknown SOLUS icon: ${name}`);
  const label = titleAccess || title;
  const body = rotate ? `<g transform="rotate(${rotate} 12 12)">${asset.body}</g>` : asset.body;
  return (
    <SvgIcon
      {...props}
      ref={ref}
      viewBox="0 0 24 24"
      fontSize={fontSize}
      role={label ? 'img' : props.role}
      aria-label={label || props['aria-label']}
      aria-hidden={label || props['aria-label'] ? undefined : true}
      data-solus-icon={name}
      sx={[
        { fill: 'none', flexShrink: 0, verticalAlign: 'middle', ...(size != null ? { width: size, height: size } : {}) },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      style={style}
    >
      <g dangerouslySetInnerHTML={{ __html: body }} />
    </SvgIcon>
  );
});

export function createSolusIcon(name, rotate = 0, displayName = name, defaults = {}) {
  const Icon = forwardRef((props, ref) => <SolusIcon name={name} rotate={rotate} {...defaults} {...props} ref={ref} />);
  Icon.displayName = `Solus${displayName}`;
  Icon.muiName = 'SvgIcon';
  return Icon;
}

const fontAwesomeSizes = { '2xs': '0.625em', xs: '0.75em', sm: '0.875em', lg: '1.25em', xl: '1.5em', '2xl': '2em' };

/** Adapter for existing Font Awesome call sites; definitions are SOLUS tokens. */
export const FontAwesomeIcon = forwardRef(function FontAwesomeIcon(
  { icon, size, spin, pulse, fixedWidth: _fixedWidth, inverse, flip, rotation,
    beat: _beat, fade: _fade, bounce: _bounce, shake: _shake, border: _border,
    pull: _pull, swapOpacity: _swapOpacity, transform: _transform, mask: _mask,
    symbol: _symbol, listItem: _listItem, style, className = '', ...props }, ref,
) {
  const token = typeof icon === 'string' ? { name: icon } : icon;
  const dimension = fontAwesomeSizes[size] || (/^\d+x$/.test(size || '') ? `${parseInt(size, 10)}em` : '1em');
  return <SolusIcon {...props} ref={ref} name={token.name} rotate={(token.rotate || 0) + (rotation || 0)}
    className={`${className}${spin || pulse ? ' solus-icon-spin' : ''}`}
    style={{ width: dimension, height: dimension, fontSize: 'inherit',
      ...(inverse ? { color: '#fff' } : {}),
      ...(flip ? { transform: `scale(${flip === 'horizontal' || flip === 'both' ? -1 : 1}, ${flip === 'vertical' || flip === 'both' ? -1 : 1})` } : {}),
      ...style }} />;
});

export default SolusIcon;
