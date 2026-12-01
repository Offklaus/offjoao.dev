import { Navigate, Route, Routes } from 'react-router'
import Layout from './components/Layout'

/**
 * O Layout lê a URL e a revista (Book) vira até a página certa. /perfil era o endereço do
 * Perfil antes de ele virar a primeira página: links antigos continuam funcionando.
 */
export default function App() {
  return (
    <Routes>
      <Route path="/perfil" element={<Navigate to="/" replace />} />
      <Route path="*" element={<Layout />} />
    </Routes>
  )
}
