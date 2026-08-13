import type { Meta, StoryObj } from '@storybook/nextjs';
import { Button } from './Button';
import { Card } from './Card';

const meta = {
  title: 'Molecules/Card',
  component: Card,
  args: {
    eyebrow: 'Release note',
    title: 'Composable surfaces',
    description:
      'Cards provide a simple way to combine typography, status, and actions without coupling to the app runtime.',
  },
  argTypes: {
    eyebrow: {
      control: 'text',
    },
    title: {
      control: 'text',
    },
    description: {
      control: 'text',
    },
  },
  parameters: {
    layout: 'centered',
  },
  render: (args) => (
    <Card
      {...args}
      footer={<Button state="secondary" label="Inspect details" />}
    />
  ),
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const ShortForm: Story = {
  args: {
    eyebrow: 'Snapshot',
    title: 'Small enough to reuse anywhere',
    description: 'A minimal card with a clear hierarchy and an isolated action.',
  },
};
