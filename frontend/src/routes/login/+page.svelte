<script>
  import { login } from '$lib/api';

  let email = '';
  let password = '';
  let error = '';
  let loading = false;

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    error = '';
    loading = true;
    try {
      await login(email, password);
      // TODO: navigate or refresh, depending on routing strategy
    } catch (e) {
      error = e instanceof Error ? e.message : 'Login failed';
    } finally {
      loading = false;
    }
  };
</script>

<form class="mx-auto mt-8 max-w-sm space-y-4" on:submit|preventDefault={handleSubmit}>
  <h1 class="text-2xl font-semibold">Login</h1>

  {#if error}
    <div class="rounded border border-red-300 bg-red-50 p-2 text-sm text-red-800">
      {error}
    </div>
  {/if}

  <div class="space-y-1">
    <label class="block text-sm font-medium" for="email">Email</label>
    <input
      id="email"
      type="email"
      class="w-full rounded border border-gray-300 px-3 py-2 text-sm"
      bind:value={email}
      required
    />
  </div>

  <div class="space-y-1">
    <label class="block text-sm font-medium" for="password">Password</label>
    <input
      id="password"
      type="password"
      class="w-full rounded border border-gray-300 px-3 py-2 text-sm"
      bind:value={password}
      required
    />
  </div>

  <button
    type="submit"
    class="w-full rounded bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
    disabled={loading}
  >
    {#if loading}
      Logging in...
    {:else}
      Login
    {/if}
  </button>
</form>

