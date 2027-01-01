<script lang='ts'>
import { dateRangeFormat } from "$lib/dateFormat";
import type { Experience } from "$lib/types.ts";

let { experience }: { experience: Experience } = $props();
const dateStr = $derived(
  dateRangeFormat(experience.startDate, experience.endDate),
);
const urlInParenthetical: boolean = $derived(
  !!experience.url?.startsWith("/blog/"),
);
</script>

<article>
  <header class="flex flex-col sm:flex-row justify-between mb-2 sm:mb-0">
    <div class="flex flex-row divide-x divide-fg-tertiary dark:divide-fg-tertiary-dark">
      <h3 class="card-heading pe-std">
        {#if experience.url !== undefined && !urlInParenthetical}
            <a href={experience.url} class="underline">{experience.name}</a>
        {:else}
          {experience.name}
        {/if}
      </h3>
      {#if experience.parenthetical !== undefined}
        <p class="ps-std text-lg text-fg-secondary dark:text-fg-secondary-dark">
          {#if urlInParenthetical}
            <a href={experience.url} class="underline">{experience.parenthetical}</a>
          {:else}
            {experience.parenthetical}
          {/if}
        </p>
      {/if}
    </div>
    <p class="text-base text-fg-primary dark:text-fg-primary-dark">{dateStr}</p>
  </header>
  {#if experience.languages !== undefined && experience.languages.length > 0}
    <p class="text-sm text-fg-tertiary dark:text-fg-tertiary-dark mb-std">{experience.languages.join(', ')}</p>
  {/if}
  <div class="prose dark:prose-invert text-base/6 max-w-max">{@html experience.description}</div>
</article>
