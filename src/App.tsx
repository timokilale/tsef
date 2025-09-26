import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { TranslationProvider } from './contexts/TranslationContext'
import WelcomePage from './pages/WelcomePage'
import RegFeePage from './pages/RegFeePage'
import PersonalInfoPage from './pages/PersonalInfoPage'
import BusinessEduPage from './pages/BusinessEduPage'
import DocUploadPage from './pages/DocUploadPage'
import FlowingAwards from './pages/FlowingAwards'

function App() {
  return (
    <TranslationProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/register/fees" element={<RegFeePage />} />
          <Route path="/register/personal" element={<PersonalInfoPage />} />
          <Route path="/register/business" element={<BusinessEduPage />} />
          <Route path="/register/upload" element={<DocUploadPage />} />
          <Route path="/flowing-awards" element={<FlowingAwards />} />
        </Routes>
      </BrowserRouter>
    </TranslationProvider>
  )
}

export default App
