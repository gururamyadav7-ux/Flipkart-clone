import Footer from './Component/Footer/Footer'
import Header from './Component/Header/Header'
import HeaderSecond from './Component/Header/HeaderSecond'
import HeaderThard from './Component/Header/HeaderThard'
import MainContent from './Component/MainContant/MainContent'

const App = () => {
  return (
    <div className=' container mx-auto p-2 bg-white overflow-hidden'>
      <Header />
      <HeaderSecond />
      <HeaderThard />
      <MainContent />
      <Footer />
    </div>
  )
}

export default App

