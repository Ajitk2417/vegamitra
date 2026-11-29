
const siteUrl = 'https://vegamitra.com'

export function StructuredData() {
  const schema = {
    '@context': 'https://schema.org',

    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,

        name: 'Vegamitra Technologies',
        alternateName: 'Vegamitra',
        url: siteUrl,

        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/icon-512.png`,
          width: 512,
          height: 512,
        },

        description:
          'Vegamitra Technologies is a Kochi-based technology solutions business providing managed IT services, cybersecurity, IT infrastructure, cloud solutions, AI automation and technical support across India.',

        location: {
          '@type': 'Place',
          name: 'Kochi, Kerala, India',
        },

        areaServed: {
          '@type': 'Country',
          name: 'India',
        },

        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+91-7517721855',
          contactType: 'customer service',
          areaServed: 'IN',
        },

        knowsAbout: [
          'Managed IT Services',
          'IT Infrastructure',
          'Cybersecurity',
          'Cloud Computing',
          'DevOps',
          'AI Automation',
          'Business Process Automation',
          'Software Solutions',
          'IT AMC Support',
          'Digital Transformation',
        ],

        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Technology Services',

          itemListElement: [
            'Managed IT Services',
            'IT Infrastructure Solutions',
            'Cybersecurity Solutions',
            'Cloud and DevOps',
            'AI and Automation',
            'Software Solutions',
            'IT AMC and Technical Support',
          ].map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service,
              provider: {
                '@id': `${siteUrl}/#organization`,
              },
              areaServed: {
                '@type': 'Country',
                name: 'India',
              },
            },
          })),
        },
      },

      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Vegamitra Technologies',

        publisher: {
          '@id': `${siteUrl}/#organization`,
        },

        inLanguage: 'en-IN',
      },

      {
        '@type': 'WebPage',
        '@id': `${siteUrl}/#webpage`,
        url: siteUrl,

        name: 'Vegamitra Technologies | IT Services, Cybersecurity & AI Solutions',

        isPartOf: {
          '@id': `${siteUrl}/#website`,
        },

        about: {
          '@id': `${siteUrl}/#organization`,
        },

        inLanguage: 'en-IN',
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
      }}
    />
  )
}
