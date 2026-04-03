import { useMemo } from 'react'

export const useDeepSpaceData = () => {
  return useMemo(
    () => ({
      slogan: 'Empowering Ethiopia with Cutting-Edge IoT Solutions',
      stats: [
        { label: 'IoT Devices Deployed', value: '15,000+ Nationwide' },
        { label: 'Client Satisfaction', value: '98% Success Rate' },
        { label: 'Innovation Partnerships', value: 'AWS, Azure, Google Cloud' },
      ],
      values: [
        'Smart Agriculture & Precision Farming',
        'Industrial Automation & Monitoring',
        'Smart City Infrastructure & IoT',
      ],
      partners: [
        { name: 'AWS', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg' },
        { name: 'Microsoft Azure', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a8/Microsoft_Azure_Logo.svg' },
        { name: 'Google Cloud', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg' },
      ],
      services: [
        { title: 'IoT Consulting', desc: 'Expert guidance on IoT strategy and implementation.' },
        { title: 'Cloud Integration', desc: 'Seamless integration with leading cloud platforms.' },
        { title: 'Data Analytics', desc: 'Advanced analytics for IoT-generated data insights.' },
        { title: 'Custom Solutions', desc: 'Tailored IoT applications for your business needs.' },
      ],
      testimonials: [
        { name: 'Ethiopian Agricultural Ministry', quote: 'QuasarTech transformed our farming with smart irrigation.' },
        { name: 'Addis Ababa City Council', quote: 'Their smart city solutions improved urban efficiency.' },
      ],
    }),
    [],
  )
}
