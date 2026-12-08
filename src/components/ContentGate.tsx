import { useEffect, type ReactNode } from 'react'
import { loadDetails, useContentReady } from '../content'
import Loading from './Loading'

/** Trang cần câu ví dụ, ngữ pháp, bài đọc: chờ phần nặng tải xong (thường đã xong từ lúc mở app) */
/** `start={false}`: chỉ chờ, không tự kích tải (dùng ở màn đầu để không tranh với lúc app vừa mở) */
export default function ContentGate({ children, fallback = <Loading />, start = true }: { children: ReactNode; fallback?: ReactNode; start?: boolean }) {
  const ready = useContentReady()
  useEffect(() => void (start && loadDetails()), [start])
  return ready ? children : fallback
}
