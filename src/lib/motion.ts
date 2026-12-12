import { gsap } from 'gsap'

/** Người dùng bật "giảm chuyển động" trong hệ thống: tắt mọi hoạt ảnh trang trí */
export function prefersReducedMotion(): boolean {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Thanh tiến độ: chạy trong 0,25 giây; với giảm chuyển động thì đặt luôn */
export function animateWidth(el: HTMLElement, percent: number) {
  if (prefersReducedMotion()) {
    el.style.width = `${percent}%`
    return
  }
  gsap.to(el, { width: `${percent}%`, duration: 0.25, ease: 'power2.out', overwrite: true })
}
