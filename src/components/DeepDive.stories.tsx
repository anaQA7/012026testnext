import type { Meta, StoryObj } from '@storybook/react';
import DeepDive from '@/components/DeepDive';

const meta = {
  title: 'Components/DeepDive',
  component: DeepDive,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'The title text displayed at the top of the deep dive component',
    },
    description: {
      control: { type: 'text' },
      description: 'The description text displayed below the title',
    },
    children: {
      control: { type: 'text' },
      description: 'Custom content to display below the title and description',
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS classes for customization',
    },
  },
} satisfies Meta<typeof DeepDive>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The most common usage pattern with title and description text only.
 */
export const Default: Story = {
  args: {
    title: 'Basic Deep Dive',
    description: 'This is a reusable deep dive component with title and description.',
  },
};

/**
 * Demonstrates how to combine text content with custom children for rich content layouts.
 */
export const WithCustomContent: Story = {
  args: {
    title: 'Deep Dive with Custom Content',
    description: 'You can pass custom children to render any content inside.',
  },
  render: (args) => (
    <DeepDive {...args}>
      <ul className="list-disc list-inside space-y-2 text-[#717171]">
        <li>Custom bullet point 1</li>
        <li>Custom bullet point 2</li>
        <li>Custom bullet point 3</li>
      </ul>
    </DeepDive>
  ),
};

/**
 * Shows the component used as a simple content container without header text.
 */
export const ChildrenOnly: Story = {
  render: () => (
    <DeepDive>
      <p className="text-[#222222]">
        Deep dive with only children - no title or description
      </p>
    </DeepDive>
  ),
  argTypes: {
    title: { table: { disable: true } },
    description: { table: { disable: true } },
  },
};

/**
 * Demonstrates the component's appearance when no props are provided.
 */
export const EmptyState: Story = {
  args: {},
  argTypes: {
    title: { table: { disable: true } },
    description: { table: { disable: true } },
    children: { table: { disable: true } },
  },
};
