<script>
  import { createEventDispatcher } from 'svelte';

  export let prompt;

  const dispatch = createEventDispatcher();

  /** @param {string} tag */
  const handleTagClick = (tag) => {
    dispatch('tagClick', { tag });
  };

  const handleCopy = async () => {
    if (navigator?.clipboard) {
      await navigator.clipboard.writeText(prompt.body);
    }
  };
</script>

<article class="mb-4 break-inside-avoid rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
  <h2 class="mb-2 text-lg font-semibold text-gray-900">
    {prompt.title}
  </h2>
  <p class="mb-3 text-sm text-gray-700 line-clamp-3">
    {prompt.body}
  </p>

  {#if prompt.tags?.length}
    <div class="mb-3 flex flex-wrap gap-2">
      {#each prompt.tags as tag}
        <button
          type="button"
          class="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-200"
          on:click={() => handleTagClick(tag)}
        >
          #{tag}
        </button>
      {/each}
    </div>
  {/if}

  <button
    type="button"
    class="rounded bg-blue-600 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-700"
    on:click={handleCopy}
  >
    Copy
  </button>
</article>

