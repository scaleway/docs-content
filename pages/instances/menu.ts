export const instancesMenu = {
  items: [
    {
      label: 'Overview',
      slug: '../instances',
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
          label: 'Create an Instance',
          slug: 'create-an-instance',
        },
        {
          label: 'Create and manage Instance templates',
          slug: 'create-manage-instance-templates',
        },
        {
          label: 'Create and manage Instance groups',
          slug: 'create-manage-instance-groups',
        },
        {
          label: 'Tag Instances hosting healthcare data (HDS)',
          slug: 'tag-instances-hds',
        },
        {
          label: 'Manage Instance storage',
          slug: 'manage-storage',
        },
        {
          label: 'Use scratch storage',
          slug: 'use-scratch-storage',
        },
        {
          label: 'Connect to an Instance',
          slug: 'connect-to-instance',
        },
        {
          label: 'Use public IPs',
          slug: 'use-flexips',
        },
        {
          label: 'Migrate flexible IPs to IPAM',
          slug: 'migrate-ipam',
        },
        {
          label: 'Migrate Local Storage volumes to Block Storage',
          slug: 'migrate-local-storage-to-sbs',
        },
        {
          label: 'Use Security Groups',
          slug: 'use-security-groups',
        },
        {
          label: 'Use Private Networks',
          slug: 'use-private-networks',
        },
        {
          label: 'Use Private Network interfaces',
          slug: 'use-private-network-interfaces',
        },
        {
          label: 'Configure reverse DNS',
          slug: 'configure-reverse-dns',
        },
        {
          label: 'Send emails from your Instance',
          slug: 'send-emails-from-your-instance',
        },
        {
          label: 'Enable OpenSSH server on Windows',
          slug: 'enable-openssh-windows',
        },
        {
          label: 'Reset the RDP password of a Windows Instance',
          slug: 'reset-rdp-password-windows',
        },
        {
          label: 'Use placement groups',
          slug: 'use-placement-groups',
        },
        {
          label: 'Create an image',
          slug: 'create-a-backup',
        },
        {
          label: 'Create an image from a snapshot',
          slug: 'create-image-from-snapshot',
        },
        {
          label: 'Resize Instances',
          slug: 'resize-instances',
        },
        {
          label: 'Migrate Instances',
          slug: 'migrate-instances',
        },
        {
          label: 'Use standby mode',
          slug: 'use-standby-mode',
        },
        {
          label: 'Use boot modes',
          slug: 'use-boot-modes',
        },
        {
          label: 'Use Cloud-init',
          slug: 'use-cloud-init',
        },
        {
          label: 'Protect an Instance',
          slug: 'use-protected-instance',
        },
        {
          label: 'Power off an Instance',
          slug: 'power-off-instance',
        },
        {
          label: 'Use the serial console',
          slug: 'use-serial-console',
        },
        {
          label: 'Delete an Instance',
          slug: 'delete-instance',
        },
        {
          label: 'Configure IAM rights for Dedicated Pools',
          slug: 'configure-iam-rights-dedicated-pools',
        },
      ],
      label: 'How to',
      slug: 'how-to',
    },
    {
      items: [
        {
          label: 'Instances API Reference',
          slug: 'https://www.scaleway.com/en/developers/api/instances',
        },
        {
          label: 'Scaleway CLI Cheatsheet',
          slug: 'cli-cheatsheet',
        },
        {
          label: 'Creating and Managing Instances',
          slug: 'creating-managing-instances-with-cliv2',
        },
        {
          label: 'Getting started with Autoscaling Groups',
          slug: 'getting-started-autoscaling-groups',
        },
        {
          label: 'Tag Instances hosting healthcare data (HDS) using the CLI or API',
          slug: 'tag-instances-hds-cli-api',
        },
        {
          label: 'Creating backups',
          slug: 'creating-backups',
        },
        {
          label: 'Changing the commercial type of an Instance',
          slug: 'migrating-instances',
        },
        {
          label: 'Using the import/export feature (API)',
          slug: 'snapshot-import-export-feature',
        },
        {
          label: 'Managing Instance snapshots with the CLI (v2)',
          slug: 'managing-instance-snapshot-via-cli',
        },
        {
          label: 'Using cloud-init',
          slug: 'using-cloud-init',
        },
        {
          label: 'Using placement groups',
          slug: 'using-placement-groups',
        },
      ],
      label: 'API/CLI',
      slug: 'api-cli',
    },
    {
      items: [
        {
          label: 'Choosing an Instance type',
          slug: 'choosing-instance-type',
        },
        {
          label: 'Choosing between shared or dedicated CPUs',
          slug: 'choosing-shared-vs-dedicated-cpus',
        },
        {
          label: 'Creating a Windows Server golden image',
          slug: 'creating-a-windows-golden-image',
        },
        {
          label: 'Instances datasheet',
          slug: 'instances-datasheet',
        },
        {
          label: 'Instances Shared Responsibility Model',
          slug: 'instances-shared-responsibility-model',
        },
        { label: 'Proportional resource allocation', 
          slug: 'proportional-resource-allocation',
        },
        {
          label: 'Instances internet and Block Storage bandwidth overview',
          slug: 'instances-bandwidth-overview',
        },
        {
          label: 'The right Instance for development purposes',
          slug: 'development',
        },
        {
          label: 'The right Instance for production purposes',
          slug: 'general-purpose',
        },
        {
          label: 'The right Instance for specialized purposes',
          slug: 'specialized',
        },
        {
          label: 'Instance OS images and InstantApps',
          slug: 'images-and-instantapps',
        },
        {
          label: 'Using Red Hat Enterprise Linux with BYOS on Scaleway',
          slug: 'use-red-hat-license',
        },
        {
          label: 'Understanding the differences between ARM and x86 Instances',
          slug: 'understanding-differences-x86-arm',
        },
        {
          label: 'Moving Instances between Availability Zones and Projects',
          slug: 'moving-instances-between-az-and-projects',
        },
        {
          label: 'Understanding QEMU Guest Agent',
          slug: 'understanding-qemu-guest-agent',
        },
        {
          label: 'Understanding automatic network hot-reconfiguration',
          slug: 'understanding-automatic-network-hot-reconfiguration',
        },
        {
          label: 'Understanding Scaleway guest packages',
          slug: 'understanding-scaleway-guest-packages',
        },
        {
          label: 'Understanding security groups for Private Network interfaces',
          slug: 'understanding-security-groups-private-network-interfaces',
        },
        {
          label: 'Understanding Instance pricing',
          slug: 'understanding-instance-pricing',
        },
        {
          label: 'Understanding Instance lifecycle',
          slug: 'instance-lifecycle',
        },
        {
          label: 'Understanding Instance states',
          slug: 'instance-states',
        },
        {
          label: 'Understanding scratch storage',
          slug: 'understanding-scratch-storage',
        },
        {
          label: 'Identifying devices of an Instance',
          slug: 'identify-devices',
        },
        {
          label: 'Migrating VMware virtual machines to Scaleway Instances',
          slug: 'migrating-vms-vmware-scaleway',
        },
        {
          label: 'Preventing outgoing DDOS',
          slug: 'preventing-outgoing-ddos',
        },
        {
          label: 'Configuring Instances manually on a Private Network',
          slug: 'manual-configuration-private-ips',
        },
        {
          label: 'Using tags to add Instance-specific SSH keys',
          slug: 'add-instance-specific-ssh-keys-using-tags',
        },
        {
          label: 'Compatibility between Scaleway OS Images and Flexible IPs',
          slug: 'compatibility-scw-os-images-flexible-ip',
        },
        {
          label:
            'Enabling DHCP network configuration for Windows Server 2022 Instances',
          slug: 'enabling-dhcp-network-configuration-windows-server-2022',
        },
        {
          label: 'Historical Instances offerings',
          slug: 'historical-offers',
        },
      ],
      label: 'Additional Content',
      slug: 'reference-content',
    },
    {
      label: 'Troubleshooting',
      slug: 'troubleshooting',
    },
  ],
  label: 'CPU Instances',
  slug: 'instances',
}
