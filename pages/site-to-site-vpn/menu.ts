export const siteToSiteVpnMenu = {
  items: [
    {
      label: 'Overview',
      slug: '../site-to-site-vpn',
    },
    {
      label: 'Concepts',
      slug: 'concepts',
    },
    {
      label: 'Quickstart',
      slug: 'quickstart',
    },
    {
      label: 'FAQ',
      slug: 'faq',
    },
    {
      items: [
        {
          label: 'Create and manage a VPN gateway',
          slug: 'create-manage-vpn-gateway',
        },
        {
          label: 'Create and manage a customer gateway',
          slug: 'create-manage-customer-gateway',
        },
        {
          label: 'Create and manage a routing policy',
          slug: 'create-manage-routing-policy',
        },
        {
          label: 'Create and manage a VPN connection',
          slug: 'create-manage-vpn-connection',
        },
        {
          label: 'Create and manage a pre-shared key (PSK)',
          slug: 'create-manage-psk',
        },
      ],
      label: 'How to',
      slug: 'how-to',
    },
    {
      items: [
        {
          label: 'Site-to-Site VPN API Reference',
          slug: 'https://www.scaleway.com/en/developers/api/site-to-site-vpn',
        },
      ],
      label: 'API/CLI',
      slug: 'api-cli',
    },
    {
      items: [
        {
          label: 'Understanding Site-to-Site VPN',
          slug: 'understanding-s2svpn',
        },
        {
          label:
            'Establishing a Site-to-Site VPN between Scaleway and AWS with the console',
          slug: 'configure-site-to-site-vpn-aws-scw',
        },
        {
          label:
            'Establishing a Site-to-Site VPN between Scaleway and AWS with Terraform',
          slug: 'configure-site-to-site-vpn-aws-scw-terraform',
        },
        {
          label: 'High availability and multi-site configurations',
          slug: 'ha-multisite-configurations',
        },
        {
          label: 'Site-to-Site VPN Security proposals',
          slug: 'security-proposals',
        },
        {
          label: 'Statuses',
          slug: 'statuses',
        },
        {
          label: 'Configuring a customer gateway device',
          slug: 'configuring-customer-gateway-device',
        },
        {
          label: 'Using BGP communities',
          slug: 'bgp-communities',
        },
      ],
      label: 'Additional Content',
      slug: 'reference-content',
    },
  ],
  label: 'Site-to-Site VPN',
  slug: 'site-to-site-vpn',
}
