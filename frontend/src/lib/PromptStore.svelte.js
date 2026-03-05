import { fetchPrompts } from './api';

let prompts = $state([]);
let searchQuery = $state('');
let activeTags = $state([]);
let loading = $state(false);
let error = $state(null);

const filteredPrompts = $derived(() => {
  let list = prompts;

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.body.toLowerCase().includes(q),
    );
  }

  if (activeTags.length > 0) {
    list = list.filter((p) =>
      activeTags.every((tag) => p.tags?.includes(tag)),
    );
  }

  return list;
});

$effect(() => {
  (async () => {
    loading = true;
    error = null;
    try {
      const search = searchQuery || undefined;
      prompts = await fetchPrompts({ search });
    } catch (e) {
      error = e instanceof Error ? e.message : 'Unknown error';
    } finally {
      loading = false;
    }
  })();
});

export { prompts, filteredPrompts, searchQuery, activeTags, loading, error };

