import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { HotspotModal } from '../src/components/HotspotModal';

describe('HotspotModal', () => {
  const mockHotspot = {
    id: 'test',
    name: 'Test Hotspot',
    position: { top: '50%', left: '50%' },
    idealTalkingPoints: ['Point 1', 'Point 2']
  };

  it('renders hotspot name and ideal talking points', () => {
    render(
      <HotspotModal hotspot={mockHotspot} onClose={vi.fn()} />
    );

    expect(screen.getByText('Test Hotspot')).toBeInTheDocument();
    expect(screen.getByText('Point 1')).toBeInTheDocument();
    expect(screen.getByText('Point 2')).toBeInTheDocument();
  });

  it('renders record button', () => {
    render(
      <HotspotModal hotspot={mockHotspot} onClose={vi.fn()} />
    );

    const recordButton = screen.getByRole('button', { name: /record/i });
    expect(recordButton).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    const onClose = vi.fn();
    render(
      <HotspotModal hotspot={mockHotspot} onClose={onClose} />
    );

    const closeButton = screen.getByRole('button', { name: /close modal/i });
    fireEvent.click(closeButton);

    expect(onClose).toHaveBeenCalled();
  });
});
