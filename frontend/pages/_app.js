import '../styles/globals.css'

import { Toaster } from 'react-hot-toast'
import Layout from '../components/Layout'

export default function App({ Component, pageProps }) {
  return (
    <>
      <Toaster position="top-right" toastOptions={{
        success: { duration: 2500 },
        error: { duration: 3500 }
      }} />
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  )
}
