<script>
  import PromptCard from '$lib/PromptCard.svelte';
  import * as PromptStore from '$lib/PromptStore.svelte.js';

  const { prompts, loading, error } = PromptStore;

  let allTags = [];
  let visiblePrompts = [];
  let searchQuery = '';
  /** @type {string[]} */
  let activeTags = [];

  // keep store state in sync with local UI state
  // @ts-ignore
  $: PromptStore.searchQuery = searchQuery;
  // @ts-ignore
  $: PromptStore.activeTags = activeTags;

  /** @param {string} tag */
  const toggleTag = (tag) => {
    if (activeTags.includes(tag)) {
      activeTags = activeTags.filter((t) => t !== tag);
    } else {
      activeTags = [...activeTags, tag];
    }
  };

  // tags derived from all prompts
  // @ts-ignore
  $: allTags = Array.from(
    new Set(
      // @ts-ignore
      (prompts || []).flatMap((p) => p.tags ?? []),
    ),
  ).sort();

  // filtered prompts from store
  // @ts-ignore
  $: visiblePrompts = PromptStore.filteredPrompts || [];
</script>

<main class="mx-auto max-w-5xl px-4 py-8">
  <section class="mb-6 space-y-4">
    <h1 class="text-3xl font-bold text-gray-900">Prompt Library</h1>

    <div>
      <input
        type="text"
        placeholder="Search prompts..."
        class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        bind:value={searchQuery}
      />
    </div>

    {#if allTags.length}
      <div class="flex flex-wrap gap-2">
        {#each allTags as tag}
          <button
            type="button"
            class="rounded-full px-3 py-1 text-xs font-medium transition-colors
              {activeTags.includes(tag)
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}"
            on:click={() => toggleTag(tag)}
          >
            #{tag}
          </button>
        {/each}
      </div>
    {/if}
  </section>

  {#if error}
    <div class="mb-4 rounded border border-red-300 bg-red-50 p-3 text-sm text-red-800">
      {error}
    </div>
  {/if}

  {#if loading}
    <p class="text-sm text-gray-500">Loading prompts...</p>
  {:else if visiblePrompts.length === 0}
    <p class="text-sm text-gray-500">No prompts found.</p>
  {:else}
    <section class="columns-1 gap-4 md:columns-2 lg:columns-3">
      {#each visiblePrompts as prompt (prompt.id)}
        <PromptCard {prompt} on:tagClick={(e) => toggleTag(e.detail.tag)} />
      {/each}
    </section>
  {/if}
</main>

