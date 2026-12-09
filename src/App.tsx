
import AppRouter from './routes/AppRouter'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import NotificationContainer from './components/common/NotificationContainer'
import ErrorBoundary from './components/common/ErrorBoundary'

function App() {
  return (
    <ErrorBoundary>
      <Navbar />
      <NotificationContainer />

      <AppRouter />

      <Footer />
    </ErrorBoundary>
  )
}

export default App
