import '@fontsource-variable/noto-sans-sc'
import '@fontsource/fredoka/500.css'
import '@fontsource/fredoka/600.css'
import '@fontsource/fredoka/700.css'
import '@fontsource/zcool-kuaile/400.css'
import '@fontsource-variable/nunito'
import 'lxgw-wenkai-screen-webfont/lxgwwenkaigbscreen.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App'
import './index.css'
import { startCloud } from './lib/cloud'

void startCloud()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
