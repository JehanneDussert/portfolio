<template>
  <ul class="rows">
    <li v-for="item in items" :key="item.title">
      <component
        :is="item.href ? 'a' : 'div'"
        class="row"
        :class="{ link: item.href }"
        v-bind="item.href ? { href: item.href, target: '_blank', rel: 'noopener' } : {}"
      >
        <span class="main">
          <span class="title">
            {{ item.title }}<template v-if="item.href">&nbsp;<span class="arrow" aria-hidden="true">↗</span><span class="sr-only"> {{ t.ui.newTab }}</span></template>
          </span>
          <span class="sub">{{ item.subtitle }}</span>
          <span v-if="item.description" class="desc">{{ item.description }}</span>
          <span v-if="item.points?.length || item.image" class="feature">
            <span v-if="item.image" class="photo">
              <img :src="item.image.src" :alt="item.image.alt" width="600" height="750" loading="lazy" decoding="async" />
              <span v-if="item.image.credit" class="credit">{{ item.image.credit }}</span>
            </span>
            <span v-if="item.points?.length" class="points" role="list">
              <span v-for="p in item.points" :key="p" class="point" role="listitem">{{ p }}</span>
            </span>
          </span>
        </span>
        <span class="year">{{ item.year }}</span>
      </component>
      <RouterLink v-if="item.related" :to="item.related.href" class="related">
        {{ item.related.label }}&nbsp;<span aria-hidden="true">→</span>
      </RouterLink>
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { ListItem } from '@/content/types'
import { usePage } from '@/composables/useContent'

defineProps<{ items: ListItem[] }>()
const { t } = usePage()
</script>

<style scoped>
.rows li { border-top: 1px solid var(--rule); }
.rows li:last-child { border-bottom: 1px solid var(--rule); }
.row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 24px;
  align-items: baseline;
  padding: 18px 0;
  min-height: 44px;
}
.main { display: grid; gap: 4px; }
.title {
  font-size: 18px;
  font-weight: 500;
  color: var(--fg);
}
.sub,
.year {
  font-size: 14px;
  color: var(--dim);
}
.year { font-variant-numeric: tabular-nums; white-space: nowrap; }
.desc {
  max-width: 640px;
  margin-top: 4px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--mute);
}
.feature {
  display: grid;
  grid-template-columns: 168px 1fr;
  gap: 24px;
  align-items: start;
  margin-top: 16px;
}
.feature:not(:has(.photo)) { grid-template-columns: 1fr; }
.photo { display: grid; gap: 6px; }
.photo img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 4px;
}
.credit { font-size: 12px; color: var(--dim); }
.points { display: grid; gap: 8px; max-width: 520px; }
.point {
  position: relative;
  padding-left: 16px;
  font-size: 15px;
  line-height: 1.5;
  color: var(--mute);
}
.point::before {
  content: '';
  position: absolute;
  left: 0;
  top: .75em;
  width: 6px;
  height: 1px;
  background: var(--dim);
}
@media (max-width: 600px) {
  .feature { grid-template-columns: 1fr; }
  .photo { max-width: 200px; }
  .points { order: -1; }
}
.related {
  display: inline-block;
  margin: -6px 0 18px;
  font-size: 14px;
  color: var(--dim);
}
.related:hover,
.related:focus-visible { color: var(--fg); }
.arrow {
  display: inline-block;
  color: var(--ring);
  transition: transform .3s var(--ease-out);
}
.link:hover .arrow,
.link:focus-visible .arrow { transform: translate(2px, -2px); }
.link:focus-visible { outline-offset: 2px; }
</style>
