import Footer from '../components/common/Footer'
import Header from '../components/common/Header'
import Crosshair from '../components/common/crosshair'

function MainLayout({ children }) {
  return (
    <div className="layout">
      <Header />
      <main className="layout__main crt-overlay">{children}</main>
      <Footer />
      <div className="frame-line frame-line--left" aria-hidden="true" />
      <div className="frame-line frame-line--right" aria-hidden="true" />
      <div className="frame-line frame-line--horizontal" aria-hidden="true" />
      <div className="crt-center-line" aria-hidden="true" />
      <Crosshair color="rgba(0, 51, 102, 0.55)" />
    </div>
  )
}

export default MainLayout
