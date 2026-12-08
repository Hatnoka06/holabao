import '@fontsource/fredoka/600.css'
import '@fontsource/fredoka/700.css'
import '@fontsource-variable/grandstander'
import '@fontsource/mali/400.css'
import '@fontsource/mali/600.css'
import '@fontsource/mali/700.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { loadDetails } from './content'
import { BrowserRouter } from 'react-router'
import App from './App'
import Crash from './components/Crash'
import './index.css'
import { startCloud } from './lib/cloud'
// Ba phông chữ Hán có ~300 khai báo (≈300 KB CSS): tải song song, không chặn màn hình đầu
void import('@fontsource-variable/noto-sans-sc')
void import('@fontsource/zcool-kuaile/400.css')
void import('lxgw-wenkai-screen-webfont/lxgwwenkaigbscreen.css')
import { startMascotLife } from './lib/mascotLife'
import { unlockSound } from './lib/sfx'

void startCloud()
startMascotLife()
unlockSound()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Crash>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Crash>
  </StrictMode>,
)

// Đã vẽ được: lần sau gặp lỗi tải tệp thì lại được tự tải lại
setTimeout(() => {
  try {
    sessionStorage.removeItem('holabao.rescued')
  } catch {
    /* bỏ qua */
  }
}, 10_000)

// Màn đầu hiện xong rồi mới tải ngầm câu ví dụ, ngữ pháp, bài đọc (mỗi cấp một gói, tải song song)
setTimeout(() => void loadDetails(), 300)
