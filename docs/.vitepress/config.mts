import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'en-US',
  title: 'NVIDIA macOS Driver Guide',
  description: 'A community guide to NVIDIA GPUs, drivers, and troubleshooting on macOS.',
  base: '/nvidia-mac-driver-guide/',
  themeConfig: {
    nav: [
      { text: 'Guide', link: '/guide/' },
    ],
    sidebar: [
      {
        text: 'Guide',
        items: [{ text: 'Overview', link: '/guide/' }],
      },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/spacedouut/nvidia-mac-driver-guide' },
    ],
  },
})
