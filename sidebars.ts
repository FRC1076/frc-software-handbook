import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Quick Start (4 Hours)',
      link: {
        type: 'doc',
        id: 'quick-start/index',
      },
      items: [
        'quick-start/setup',
        'quick-start/java-basics',
        'quick-start/classes-and-objects',
        'quick-start/methods-and-constructors',
        'quick-start/inheritance-and-interfaces',
        'quick-start/reading-robot-code',
        'quick-start/whats-next',
      ],
    },
    {
      type: 'category',
      label: 'Deep Dive Modules',
      link: {
        type: 'doc',
        id: 'deep-dive/index',
      },
      items: [
        'deep-dive/module-07-interfaces/index',
        'deep-dive/module-08-arrays-collections/index',
        'deep-dive/module-09-enums/index',
        'deep-dive/module-10-lambdas/index',
        'deep-dive/module-11-generics/index',
        // Additional modules will be added later
      ],
    },
    {
      type: 'category',
      label: 'Understanding Bebop',
      link: {
        type: 'doc',
        id: 'robot-deep-dive/index',
      },
      items: [
        'robot-deep-dive/subsystems',
        'robot-deep-dive/state-machine',
        'robot-deep-dive/swerve-drive',
        'robot-deep-dive/scoring-mechanism',
        'robot-deep-dive/hardware-io-pattern',
      ],
    },
    {
      type: 'category',
      label: 'Guided Code Tours',
      link: {
        type: 'doc',
        id: 'guided-tours/index',
      },
      items: [
        'guided-tours/tour-01-beambreak',
        'guided-tours/tour-02-index-subsystem',
        'guided-tours/tour-03-io-pattern',
        // More tours coming soon
      ],
    },
    {
      type: 'category',
      label: 'Reference',
      link: {
        type: 'doc',
        id: 'reference/index',
      },
      items: [
        'reference/file-index',
        'reference/concept-index',
      ],
    },
  ],
};

export default sidebars;
