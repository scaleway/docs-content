export const dataOrchestratorMenu = {
  items: [
    {
      label: 'Overview',
      slug: '../data-orchestrator',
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
      items: [
        {
          label: 'Create a workflow',
          slug: 'create-workflow',
        },
        {
          label: 'Run a workflow',
          slug: 'run-workflow',
        },
        {
          label: 'Monitor a workflow',
          slug: 'monitor-workflow',
        },
        {
          label: 'Schedule a workflow',
          slug: 'schedule-workflow',
        },
        {
          label: 'Delete a workflow',
          slug: 'delete-workflow',
        },
      ],
      label: 'How to',
      slug: 'how-to',
    },
    {
      items: [
        {
          label: 'Action tasks',
          slug: 'action-tasks',
        },
        {
          label: 'Logic tasks',
          slug: 'logic-tasks',
        },
        {
          label: 'Injected environment variables',
          slug: 'injected-environment-variables',
        },
        {
          label: 'Enable verbose mode',
          slug: 'verbose-mode',
        },
        {
          label: 'Use secrets from Secret Manager',
          slug: 'use-secrets',
        },
        {
          label: 'Cron schedules',
          slug: 'cron-schedules',
        },
        {
          label: 'DSL concepts',
          slug: 'dsl',
        },
        {
          label: 'DSL reference',
          slug: 'dsl-reference',
        },
        {
          label: 'DSL tasks',
          slug: 'dsl-tasks',
        },
        {
          label: 'Workflow schema',
          slug: 'workflow-schema',
        },
      ],
      label: 'Additional Content',
      slug: 'reference-content',
    },
  ],
  label: 'Data Orchestrator',
  slug: 'data-orchestrator',
}
