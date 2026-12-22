export const fileStorageMenu = {
  items: [
    {
      label: 'Overview',
      slug: '../file-storage',
    },
    {
      items: [
        {
          label: 'Understanding File Storage',
          slug: 'understanding-file-storage',
        },
        {
          label: 'Performance scaling',
          slug: 'performance-scaling',
        },
        {
          label: 'File Storage and Instances selection',
          slug: 'instance-selection',
        },
        {
          label: 'Glossary',
          slug: 'glossary',
        },
      ],
      label: 'Concepts',
      slug: 'concepts',
    },
    {
      label: 'Quickstart',
      slug: 'quickstart',
    },
    {
      items: [
        {
          label: 'Create a file system',
          slug: 'create-file-system',
        },
        {
          label: 'Resize a file system',
          slug: 'resize-file-system',
        },
        {
          label: 'Manage and delete a file system',
          slug: 'manage-delete-file-system',
        },
      ],
      label: 'File systems',
      slug: 'file-systems',
    },
    {
      items: [
        {
          label: 'Attach a file system',
          slug: 'attach-file-system',
        },
        {
          label: 'Mount a file system to an Instance',
          slug: 'mount-file-system',
        },
        {
          label: 'Unmount a file system from an Instance',
          slug: 'unmount-file-system',
        },
        {
          label: 'Detach a file system',
          slug: 'detach-file-system',
        },
      ],
      label: 'Instance attachment',
      slug: 'instance-attachment',
    },
    {
      items: [
        {
          label: 'Create a snapshot',
          slug: 'create-a-snapshot',
        },
        {
          label: 'Manage and delete a snapshot',
          slug: 'manage-delete-snapshot',
        },
        {
          label: 'Create a file system from a snapshot',
          slug: 'create-file-system-from-snapshot',
        },
        {
          label: 'Managing snapshots using the Scaleway API',
          slug: 'manage-snapshots-api',
        },
      ],
      label: 'Snapshots',
      slug: 'snapshots',
    },
    {
      items: [
        {
          label: 'Features and limitations',
          slug: 'features-limitations',
        },
        {
          label: 'File Storage and Instances selection',
          slug: 'file-system-instance-selection',
        },
        {
          label: 'Using File Storage with the Scaleway CLI',
          slug: 'use-file-storage-cli',
        },
      ],
      label: 'API and CLI',
      slug: 'api-cli',
    },
    {
      label: 'FAQ',
      slug: 'faq',
    },
    {
      items: [
        {
          label: 'I am experiencing locking issues',
          slug: 'locking-issues',
        },
      ],
      label: 'Troubleshooting',
      slug: 'troubleshooting',
    },
  ],
  label: 'File Storage',
  slug: 'file-storage',
}
