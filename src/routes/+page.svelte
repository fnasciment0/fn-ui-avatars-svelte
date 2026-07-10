<script lang="ts">
    import Avatar from '$lib/Avatar.svelte';
</script>

<main style="padding: 2rem; font-family: sans-serif;">
    <h1>Playground: fn-ui-avatars-svelte</h1>

    <section style="display: flex; gap: 1rem; align-items: center; margin-top: 2rem;">
        <Avatar name="fn-ui-avatars" />
        <Avatar name="Fábio Nascimento" />

        <Avatar 
            name="Svelte Wrapper"
            size={100}
            rounded={true}
            color="ff3e00" />

        <Avatar 
            name="Extra HTML" 
            size={64} 
            style="border: 4px solid black; box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.2);"
            title="Hover me!" />

        <Avatar 
            name="John Doe" 
            size={120} 
            rounded={false}
            palette={['#FF3E00', '#1F2937', '#676778']}
            class="rounded-xl shadow-lg border-4 border-white hover:scale-105 transition-transform"
            onclick={() => alert('Avatar clicked!')} />
    </section>
</main>