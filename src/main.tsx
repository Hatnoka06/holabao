import '@fontsource-variable/noto-sans-sc'
import '@fontsource/fredoka/600.css'
import '@fontsource/fredoka/700.css'
import '@fontsource/zcool-kuaile/400.css'
import '@fontsource-variable/grandstander'
import '@fontsource/mali/400.css'
import '@fontsource/mali/600.css'
import '@fontsource/mali/700.css'
import 'lxgw-wenkai-screen-webfont/lxgwwenkaigbscreen.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App'
import './index.css'
import { startCloud } from './lib/cloud'
import { startMascotLife } from './lib/mascotLife'
import { unlockSound } from './lib/sfx'

void startCloud()
startMascotLife()
unlockSound()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
