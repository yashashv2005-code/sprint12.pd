import type { Meta, StoryObj } from '@storybook/nextjs';
import { Button } from './Button';

const meta = {
  title: 'Atoms/Button',
  component: Button,
  args: {
    state: 'primary',
    label: 'Continue',
  },
  argTypes: {
    state: {
      control: 'select',
      options: ['primary', 'secondary', 'disabled'],
    },
    label: {
      control: 'text',
    },
  },
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Primary: Story = {
  args: {
    state: 'primary',
    label: 'Primary action',
  },
};

export const Secondary: Story = {
  args: {
    state: 'secondary',
    label: 'Secondary action',
  },
};

export const Disabled: Story = {
  args: {
    state: 'disabled',
    label: 'Disabled action',
  },
};
