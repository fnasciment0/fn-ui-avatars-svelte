<script lang="ts">
    import { getAvatarUrl, type AvatarOptions } from 'fn-ui-avatars';
	import type { HTMLImgAttributes } from 'svelte/elements';

    interface Props extends Omit<HTMLImgAttributes, 'color'>, Omit<AvatarOptions, 'name'> {
        name: string;
    }

    let {
        name,
        size,
        fontSize,
        length,
        rounded,
        color,
        palette,
        format,
        baseUrl,
        alt,
        ...restProps
    }: Props = $props();

    let cleanOptions = $derived(
        Object.fromEntries(
            Object.entries({ size, fontSize, length, rounded, color, palette, format, baseUrl })
                .filter(([, value]) => value !== undefined)
        ) as AvatarOptions
    );

    let src = $derived(getAvatarUrl(name, cleanOptions));
</script>

<img
    {src}
    alt={alt || name}
    {...restProps}
/>