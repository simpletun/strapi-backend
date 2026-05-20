'use strict';

const articles = [
  {
    documentId: 'sbujjuawyc4zz40vr51odgoy',
    title: 'A bug is becoming a meme on the internet',
    blocks: [
      {
        __component: 'shared.rich-text',
        body: `## The Bug That Broke the Internet's Brain

In 2022, a developer posted a Stack Overflow question that seemed almost too mundane to notice: why did a certain MySQL query return different results depending on whether the database was under load? It had 47 upvotes within a day.

The answer, it turned out, involved a race condition in MySQL's query cache — one that had technically been documented in a footnote of the release notes three major versions back. Nobody had read the footnote.

Within a week, the thread had spawned a Reddit post, two YouTube explainers, and a meme format comparing the behavior to various disappointments in life: job interviews, IKEA assembly instructions, that one friend who's always "five minutes away."`,
      },
      {
        __component: 'shared.quote',
        title: 'Donald Knuth',
        body: 'Beware of bugs in the above code; I have only proved it correct, not tried it.',
      },
      {
        __component: 'shared.rich-text',
        body: `## Why It Resonated

The bug wasn't catastrophic. Nobody lost data. No production system went down. That was almost the point.

It was the kind of bug that every developer has met — the one that only appears on Tuesdays, or only when the moon is full, or only in the presence of a specific combination of table sizes and server load. The meme worked because it captured something true: some bugs resist logic. They exist in the gap between "this is how it's documented" and "this is what it actually does."

The MySQL issue was eventually patched. The meme format, meanwhile, has been applied to at least four other database engines and shows no signs of slowing down.`,
      },
    ],
  },
  {
    documentId: 'kppnbrfhisymsjy2e3ay5osh',
    title: 'Beautiful picture',
    blocks: [
      {
        __component: 'shared.rich-text',
        body: `## What Makes a Photo Stop You in Your Tracks

You're scrolling — fast, almost reflexively — and then something makes your thumb slow down. A photograph. You're not sure why. The composition isn't technically perfect. The subject isn't extraordinary. But something about the light, or the moment, or the way the frame edges cut the world, makes you pause.

That pause is what photographers spend careers chasing.

Henri Cartier-Bresson called it "the decisive moment" — the instant when form and content align so briefly and completely that missing it means it's gone forever. He shot with a small rangefinder camera specifically because he didn't want the camera to get between him and the moment.`,
      },
      {
        __component: 'shared.quote',
        title: 'Ansel Adams',
        body: 'You don\'t take a photograph, you make it.',
      },
      {
        __component: 'shared.rich-text',
        body: `## The Space Between the Shutter and the Eye

Modern cameras can take forty frames per second. AI can sharpen blurry edges and recover blown-out highlights. Noise that would have ruined a shot in 2005 disappears in post.

And yet the photographs that stop people mid-scroll are rarely the ones with the most megapixels. They're the ones where someone decided — consciously or instinctively — exactly when and where to put the lens.

That decision is still irreducibly human. The eye notices the way light pools in a corner, the expression that lasted half a second, the geometry formed by two strangers walking toward each other. The camera records it. The photographer sees it first.`,
      },
    ],
  },
  {
    documentId: 'vweww98t1133pwyuf8fosksw',
    title: "The Internet's Own Boy",
    blocks: [
      {
        __component: 'shared.rich-text',
        body: `## Aaron Swartz and the Fight for Open Knowledge

Aaron Swartz learned to read at age three. By the time he was thirteen he had co-authored the RSS 1.0 specification. At fourteen he was part of the working group that developed RDF. He wasn't a prodigy in the parlor-trick sense — he was someone who understood systems: how they worked, why they were built the way they were, and what they could be instead.

That lens shaped everything he cared about. He co-founded the online advocacy group Demand Progress, helped kill SOPA almost single-handedly by mobilizing millions of internet users, and spent years thinking and writing about why the free flow of information was not just a technical preference but a moral imperative.`,
      },
      {
        __component: 'shared.quote',
        title: 'Aaron Swartz',
        body: 'Information is power. But like all power, there are those who want to keep it for themselves.',
      },
      {
        __component: 'shared.rich-text',
        body: `## The Cost of a Principle

In 2010, Swartz used MIT's network to download roughly four million academic journal articles from JSTOR — articles produced largely with public funding, locked behind paywalls that most of the world couldn't afford. He was arrested in 2011. The charges carried a maximum sentence of 35 years.

JSTOR declined to pursue the case. The federal government pursued it anyway.

Swartz died in January 2013, at 26. The documentary *The Internet's Own Boy*, released the following year, traced his life and the prosecution that followed him to the end. It remains one of the clearest portraits of what it looks like when a person takes seriously the idea that knowledge should be free — and what institutions do when they disagree.`,
      },
    ],
  },
  {
    documentId: 'sx2sps1j45hqbn0mm8gydqq2',
    title: 'This Shrimp Is Awesome',
    blocks: [
      {
        __component: 'shared.rich-text',
        body: `## The Mantis Shrimp: Nature's Most Unreasonable Animal

The mantis shrimp is not actually a shrimp. It's a stomatopod — a distinct lineage of marine crustaceans that split from other arthropods somewhere around 400 million years ago. They share a common ancestor with crabs and lobsters the way you share a common ancestor with a lemur.

This matters because the mantis shrimp has had a very long time to develop its particular set of skills, and it has used that time extremely well.

Its primary weapon is a raptorial appendage called a dactyl club, which it can accelerate at 10,000 g — faster than a .22 caliber bullet. The strike is fast enough to cavitate the water in front of it, creating a momentary vacuum bubble that collapses with a secondary shockwave. It hits its prey twice per strike without even making contact the second time.`,
      },
      {
        __component: 'shared.quote',
        title: 'The Oatmeal (Matthew Inman)',
        body: 'The mantis shrimp can see 16 types of color receptors. Humans have 3. They literally see a world we cannot imagine.',
      },
      {
        __component: 'shared.rich-text',
        body: `## Sixteen Types of Color Receptors

Humans have three types of photoreceptors — the cones that detect red, green, and blue, which our brains blend into the full visible spectrum. The mantis shrimp has sixteen.

Counterintuitively, this doesn't mean they see a richer version of what we see. Research suggests their vision actually processes color *less* comparatively — the sixteen channels seem to work as a rapid parallel identification system rather than blending into a finer gradient. It's more like a barcode scanner than a painting.

What they see — the actual subjective experience of a mantis shrimp eye — remains genuinely unknown. It is one of the more reliable humbling facts in biology: here is an animal that has been looking at the ocean for hundreds of millions of years, and we have no real idea what it's been seeing.`,
      },
    ],
  },
  {
    documentId: 'mqk7xibk0v4nbee7h8p80x8q',
    title: "What's Inside a Black Hole",
    blocks: [
      {
        __component: 'shared.rich-text',
        body: `## The Place Where Physics Gets Quiet

A black hole is not a hole in the conventional sense — it doesn't go anywhere. It's a region of spacetime where gravity has become so intense that the escape velocity exceeds the speed of light. Nothing that crosses the event horizon, the invisible boundary where this condition is met, can ever return. Not matter, not information, not light.

What's inside is a question that physics has been reluctant to answer definitively, because the honest answer is: we don't know, and our best tools for knowing things may not apply there.

General relativity — Einstein's description of gravity — predicts a singularity at the center: a point of infinite density where the equations simply break down. When your theory of reality produces an infinity, that's usually the theory telling you it has reached its own limits.`,
      },
      {
        __component: 'shared.quote',
        title: 'John Wheeler',
        body: 'A black hole has no hair.',
      },
      {
        __component: 'shared.rich-text',
        body: `## The Information Paradox

Wheeler's quip — that black holes are featureless, described entirely by mass, charge, and spin — runs into a serious problem when combined with quantum mechanics.

Quantum mechanics insists that information cannot be destroyed. Every physical process is, in principle, reversible. If you burn a book, the information is scrambled but theoretically recoverable from the ashes and smoke. If a black hole evaporates — and Hawking showed in 1974 that they do, slowly, by radiating thermal energy — where does the information that fell in go?

This question has occupied theoretical physicists for fifty years. Proposed answers include: the information escapes encoded in the Hawking radiation, the information is stored on the event horizon, the black hole leaves behind a stable remnant, and space and time are actually holographic projections of a lower-dimensional reality where the information never fell in at all.

None of these is settled. All of them are strange. The inside of a black hole may be the best place in the universe to understand why.`,
      },
    ],
  },
];

async function updateArticleContent() {
  console.log('Updating article content...');

  for (const article of articles) {
    console.log(`  Updating: ${article.title}`);
    try {
      await strapi.documents('api::article.article').update({
        documentId: article.documentId,
        data: {
          blocks: article.blocks,
        },
      });
      await strapi.documents('api::article.article').publish({
        documentId: article.documentId,
      });
      console.log(`  Done: ${article.title}`);
    } catch (error) {
      console.error(`  Failed: ${article.title}`, error.message);
    }
  }

  console.log('All articles updated.');
}

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');

  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';

  await updateArticleContent();
  await app.destroy();

  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
