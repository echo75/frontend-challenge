<script setup lang="ts">
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardFooter, CardAction } from '@/components/ui/card';
import { useLaunchesStore } from '@/domains/mission-control/data/launches/lauches.store';
import type { ListLaunch } from '@/domains/mission-control/data/launches/launches.types';
import { Star } from 'lucide-vue-next';
import { useI18n } from 'vue-i18n';

const { favId = '1' } = defineProps<{ launch: ListLaunch; favId?: string }>();

const { t } = useI18n();
const launchesStore = useLaunchesStore();

function toggleFavorite() {
  if (launchesStore.isFavorite(favId)) {
    launchesStore.removeFavorite(favId);
  } else {
    launchesStore.addFavorite(favId);
  }
}
</script>

<!-- TODO: add name and description of the launch with success and failure badge -->
<template>
  <Card>
    <CardHeader>
      <CardAction class="flex items-center gap-1">
        <Button
          variant="outline"
          size="icon-sm"
          class="rounded-full"
          :class="{ 'border-yellow-400!': launchesStore.isFavorite(favId) }"
          :aria-label="t('cardLaunch.toggleFavorite')"
          @click="toggleFavorite()"
        >
          <Star />
        </Button>
      </CardAction>
    </CardHeader>

    <CardContent>
      <!-- TODO: a click on the patch for the mission/launch shows a popover with the detail -->

      <!-- TODO: if the mission had a crew, list out each crew member name with their role and agency.
       The name should be a link to their wikipedia page. When hovering over the details, show a tooltip with the image of the crew member. -->
    </CardContent>
    <CardFooter class="flex-1 items-end">
      <!-- TODO: If the mission has a lauch image, show a button that opens a dialog with the image. If the image is big, the dialog should be scrollable.  -->
    </CardFooter>
  </Card>
</template>
