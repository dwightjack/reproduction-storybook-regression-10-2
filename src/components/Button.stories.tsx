import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { Button } from './Button';

const meta = {
  component: Button,
  args: {
    children: 'Click me'
  }
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    'aria-pressed': true
  },
  play: async ({ canvas }) => {
    expect(canvas.getByText('Click me')).toBePressed();
  },
};