import React from 'react';
import type { Preview } from '@storybook/react';
import '../app/globals.css';

export const globalTypes = {
  theme: {
    name: 'Theme',
    description: 'Toggle the Storybook theme',
    defaultValue: 'light',
    toolbar: {
      icon: 'mirror',
      items: [
        { value: 'light', title: 'Light' },
        { value: 'dark', title: 'Dark' },
      ],
      showName: true,
    },
  },
};

const preview: Preview = {
  parameters: {
    controls: {
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: 'centered',
    backgrounds: { disable: true },
    actions: { argTypesRegex: '^on[A-Z].*' },
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme === 'dark' ? 'dark' : 'light';

      return (
        <div
          data-theme={theme}
          style={{
            minHeight: '100vh',
            background: 'var(--background)',
            color: 'var(--foreground)',
            padding: '3rem',
          }}
        >
          <Story />
        </div>
      );
    },
  ],
};

export default preview;
