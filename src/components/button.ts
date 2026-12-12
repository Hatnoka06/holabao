/** Nút nổi khối: gờ bóng dưới, bấm thì lún xuống (150ms, tắt khi giảm chuyển động qua index.css) */
export const press = 'shadow-press transition-[transform,box-shadow,border-color] duration-150 active:translate-y-[3px] active:shadow-none'
export const primary = 'flex min-h-12 items-center justify-center rounded-button bg-accent px-6 font-display text-[1.05rem] font-bold text-on-accent shadow-[0_6px_16px_-8px_color-mix(in_srgb,var(--accent)_80%,transparent)] hover:brightness-105 transition-transform duration-150 active:translate-y-px disabled:opacity-50 disabled:shadow-none'
export const outline = `flex min-h-12 items-center justify-center rounded-button border-2 border-line bg-card px-4 font-display font-semibold hover:border-accent disabled:opacity-50 ${press}`
