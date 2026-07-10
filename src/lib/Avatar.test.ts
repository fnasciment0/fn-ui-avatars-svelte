import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/svelte';
import Avatar from './Avatar.svelte';

describe('Svelte Avatar component', () => {

    it('renders with alt attribute equal to the name by default', () => {
        const { getByAltText } = render(Avatar, { name: 'John Doe' });

        const img = getByAltText('John Doe') as HTMLImageElement;
        expect(img).toBeDefined();
        expect(img.src).toContain('ui-avatars.com/api/');
    });


    it('must allow alt attribute to be overridden', () => {
        const { getByAltText } = render(Avatar, { 
            name: 'John Doe',
            alt: 'User Avatar' 
        });

        const img = getByAltText('User Avatar');
        expect(img).toBeDefined();
    });

    it('must correctly send the ...restProps to the img tag (ex: class, data-testid)', () => {
        const { getByTestId } = render(Avatar, { 
            name: 'John Doe',
            'data-testid': 'avatar-test',
            class: 'rounded-full shadow-lg'
        });

        const img = getByTestId('avatar-test') as HTMLImageElement;

        expect(img.className).toBe('rounded-full shadow-lg');
        expect(img.getAttribute('data-testid')).toBe('avatar-test');
    });
});