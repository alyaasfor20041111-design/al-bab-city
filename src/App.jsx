import { Outlet, ScrollRestoration } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import Splash from './components/Splash'

const focusMain = (e) => {
  e.preventDefault()
  document.getElementById('main').focus()
}

function App() {
  return (
    <>
      <a href="#main" onClick={focusMain} className="fixed top-3 right-3 z-[100] -translate-y-24 bg-wheat-400 px-5 py-3 font-medium text-forest-900 transition focus:translate-y-0">
        تخطَّ إلى المحتوى
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
      <ScrollRestoration />
      <Splash />
    </>
  )
}

export default App
