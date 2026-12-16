
import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    host: '0.0.0.0',
    allowedHosts: [
      'translat-khmer-new-pro-iwxp.onrender.com'
    ]
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: [
      'translat-khmer-new-pro-iwxp.onrender.com'
    ]
  }
})
