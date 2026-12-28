import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { StoreDirectory } from '@/components/StoreDirectory';
import { SAMPLE_STORES } from '@/data/stores';

describe('StoreDirectory component', () => {
  it('renders both sample stores and labelled controls', () => {
    render(<StoreDirectory stores={SAMPLE_STORES} />);

    expect(screen.getByLabelText(/search by store name or area/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/filter by area/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Demo Market A' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Demo Market B' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Showing all 2 sample stores');
  });

  it('filters stores by search query and shows empty state when unmatched', async () => {
    const user = userEvent.setup();
    render(<StoreDirectory stores={SAMPLE_STORES} />);

    const searchInput = screen.getByLabelText(/search by store name or area/i);
    await user.type(searchInput, 'Lakeside');

    expect(screen.queryByRole('heading', { name: 'Demo Market A' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Demo Market B' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Showing 1 of 2 sample stores');

    await user.clear(searchInput);
    await user.type(searchInput, 'xyz unknown');

    expect(screen.getByRole('heading', { name: /no matching sample stores found/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /show all sample stores/i }));

    expect(screen.getByRole('heading', { name: 'Demo Market A' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Demo Market B' })).toBeInTheDocument();
  });

  it('filters stores by area dropdown and resets cleanly', async () => {
    const user = userEvent.setup();
    render(<StoreDirectory stores={SAMPLE_STORES} />);

    const areaSelect = screen.getByLabelText(/filter by area/i);
    await user.selectOptions(areaSelect, 'Central Neighbourhood');

    expect(screen.getByRole('heading', { name: 'Demo Market A' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Demo Market B' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^reset$/i }));
    expect(screen.getByRole('heading', { name: 'Demo Market B' })).toBeInTheDocument();
  });
});
