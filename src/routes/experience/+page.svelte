<script lang='ts'>
import BackToHome from "$lib/components/BackToHome.svelte";
import Footer from "$lib/components/Footer.svelte";
import Experience from "$lib/components/Experience.svelte";
import { dateRangeFormat } from "$lib/dateFormat";
import type { PageProps } from "./$types";

let { data }: PageProps = $props();

const experienceOverview = $derived(
  data.experiences
    .map((exp) => `${exp.name}, ${dateRangeFormat(exp.startDate, exp.endDate)}`)
    .join("; "),
);
const descriptionTag = $derived(
  `Byron Sharman's experience. ${experienceOverview}.`,
);
</script>

<svelte:head>
  <title>Experience</title>
  <meta name="description" content={descriptionTag} />
</svelte:head>

<BackToHome />

<header class="my-std lg:my-lg">
  <h1 class="font-semibold text-4xl text-fg-primary dark:text-fg-primary-dark">Experience</h1>
</header>

<main class="mt-16">
  <section class="my-16">
    <h2 class="mb-8 font-semibold text-3xl text-fg-primary dark:text-fg-primary-dark">Work</h2>
    <ol class="space-y-12">
      {#each data.experiences.filter(p => p.type === "employment") as experience}
        <li>
          <Experience {experience} />
        </li>
      {/each}
    </ol>
  </section>

  <section class="my-16">
    <h2 class="mb-8 font-semibold text-3xl text-fg-primary dark:text-fg-primary-dark">Projects</h2>
    <ol class="space-y-12">
      {#each data.experiences.filter(p => p.type === "project") as experience}
        <Experience {experience} />
      {/each}
    </ol>
  </section>
</main>

<Footer classList="mt-12" />
