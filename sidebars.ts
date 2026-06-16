import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  advantageEngine: [
    'advantage-engine/overview',
    {
      type: 'category',
      label: 'Best Practices',
      items: [
        'advantage-engine/best-practices/How-to-verify-your-Google-Business-Profile',
      ],
    },
    {
      type: 'category',
      label: 'Onboarding',
      items: [
        'advantage-engine/onboarding/gbp-access',
        'advantage-engine/onboarding/gsc-access',
        'advantage-engine/onboarding/ga4-access',
        {
          type: 'category',
          label: 'CMS (choose one)',
          link: {
            type: 'generated-index',
            title: 'CMS Access (Choose One)',
            description:
              'You only need to complete ONE of the CMS options below — whichever platform your website uses.',
          },
          items: [
            'advantage-engine/onboarding/cms-choose-one/shopify',
            'advantage-engine/onboarding/cms-choose-one/gohighlevel',
            'advantage-engine/onboarding/cms-choose-one/webflow',
            'advantage-engine/onboarding/cms-choose-one/wix',
            'advantage-engine/onboarding/cms-choose-one/squarespace',
            'advantage-engine/onboarding/cms-choose-one/godaddy',
            'advantage-engine/onboarding/cms-choose-one/clickfunnels',
            'advantage-engine/onboarding/cms-choose-one/wordpress',
            'advantage-engine/onboarding/cms-choose-one/contentful',
            'advantage-engine/onboarding/cms-choose-one/drupal',
            'advantage-engine/onboarding/cms-choose-one/hubspot',
            'advantage-engine/onboarding/cms-choose-one/joomla',
            'advantage-engine/onboarding/cms-choose-one/magento',
            'advantage-engine/onboarding/cms-choose-one/salesforce',
          ],
        },
      ],
    },
  ],
};

export default sidebars;
