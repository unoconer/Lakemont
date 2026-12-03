// Brand mark — an arched window framing the Chicago skyline rising over Lake Michigan, set on a gold base.
/** Logo mark SVG. `id` must be unique per page instance. */
export function markSvg(id = 'lm', cls = 'brand__mark') {
  return `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9D3E0"/><stop offset="1" stop-color="#E5F1F4"/></linearGradient><clipPath id="${id}c"><path d="M4 44V20A20 20 0 0 1 44 20v24Z"/></clipPath></defs><path d="M4 44V20A20 20 0 0 1 44 20v24Z" fill="url(#${id})"/><g clip-path="url(#${id}c)"><path d="M10 30V18h3v-3h2.4v3H18v12ZM19 30V11.5l2-2 2 2V30ZM24.4 30V15h3.6v15ZM29.4 30V8h4v22ZM35 30V17h3.4v13Z" fill="#14324A"/><path d="M31.4 8V4.6" stroke="#14324A" stroke-width="1"/><path d="M0 30h48v18H0Z" fill="#1F5A7A"/><path d="M8 34.6h12M26 37.4h14M14 41h10" stroke="#BFE0EA" stroke-width="1.3" stroke-linecap="round"/></g><path d="M4 44V20A20 20 0 0 1 44 20v24Z" fill="none" stroke="#14324A" stroke-width="2"/><path d="M2 44h44" stroke="#C9A44A" stroke-width="2.4" stroke-linecap="round"/></svg>`;
}

export const markFile = () =>
  markSvg('g', 'mark').replace('<svg class="mark"', '<svg xmlns="http://www.w3.org/2000/svg"').replace(' aria-hidden="true" focusable="false"', '');
