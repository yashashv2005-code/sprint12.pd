import type { Meta, StoryObj } from '@storybook/nextjs';
import { Badge } from './Badge';

const meta = {
  title: 'Atoms/Badge',
  component: Badge,
  args: {
    tone: 'accent',
    children: 'Preview ready',
  },
  argTypes: {
    tone: {
      control: 'select',
      options: ['neutral', 'success', 'warning', 'accent'],
    },
    children: {
      control: 'text',
    },
  },
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Neutral: Story = {
  args: {
    tone: 'neutral',
    children: 'Neutral',
  },
};

export const Success: Story = {
  args: {
    tone: 'success',
    children: 'Success',
  },
};
