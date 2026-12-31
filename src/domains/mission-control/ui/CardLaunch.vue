<script setup lang="ts">
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardContent, CardFooter, CardAction, CardTitle, CardDescription } from '@/components/ui/card';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from '@/components/ui/tooltip';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogScrollContent } from '@/components/ui/dialog';
import { useLaunchesStore } from '@/domains/mission-control/data/launches/lauches.store';
import type { ListLaunch } from '@/domains/mission-control/data/launches/launches.types';
import { Star } from 'lucide-vue-next';
import { useI18n } from 'vue-i18n';
import { toRefs } from 'vue';

const props = withDefaults(defineProps<{ launch: ListLaunch; favId?: string }>(), {
  favId: '1',
});

const { launch, favId } = toRefs(props);

const { t } = useI18n();
const launchesStore = useLaunchesStore();

function toggleFavorite() {
  if (launchesStore.isFavorite(favId.value)) {
    launchesStore.removeFavorite(favId.value);
  } else {
    launchesStore.addFavorite(favId.value);
  }
}

function formatDate(dateUtc: string) {
  const date = new Date(dateUtc);
  return date.toLocaleString('en-US', { 
    month: 'long', 
    day: 'numeric', 
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true 
  });
}
</script>

<template>
  <Card>
    <CardHeader>
      <CardAction class="flex items-center gap-1">
              <Badge v-if="launch.success === true" class="bg-green-400 text-black">
        {{ t('general.success') }}
      </Badge>
      <Badge v-else-if="launch.success === false" variant="destructive">
        {{ t('general.failed') }}
      </Badge>
        <Button
          variant="outline"
          size="icon-sm"
          class="rounded-full"
          :class="{ 
            'border-yellow-400 bg-yellow-50': launchesStore.isFavorite(favId),
            'hover:border-yellow-100': !launchesStore.isFavorite(favId)
          }"
          :aria-label="t('cardLaunch.toggleFavorite')"
          @click="toggleFavorite()"
        >
          <Star :class="{ 'fill-yellow-400 text-yellow-400': launchesStore.isFavorite(favId) }" />
        </Button>
      </CardAction>
      <CardTitle>{{ launch.name }}</CardTitle>
      <CardDescription>
        {{ formatDate(launch.dateUtc) }} • {{ launch.rocketName }}
      </CardDescription>

    </CardHeader>

    <CardContent class="space-y-4">
      <!-- Mission Patch with Popover for Details -->
      <Popover v-if="launch.patch">
        <PopoverTrigger as-child>
          <button type="button" class="cursor-pointer">
            <img 
              :src="launch.patch" 
              :alt="t('cardLaunch.missionPatchAltText', { launch: launch.name })"
              width="256"
              height="256"
              loading="lazy"
              class="mx-auto aspect-square object-cover rounded-lg hover:opacity-80 transition-opacity"
            />
          </button>
        </PopoverTrigger>
        <PopoverContent class="w-80">
          <div class="space-y-2">
            <h4 class="font-medium">{{ launch.name }}</h4>
            <p v-if="launch.details" class="text-sm text-muted-foreground">
              {{ launch.details }}
            </p>
            <p v-else class="text-sm text-muted-foreground italic">
              No details available
            </p>
          </div>
        </PopoverContent>
      </Popover>

      <!-- Crew List with Tooltips -->
      <div v-if="launch.crew && launch.crew.length > 0" class="space-y-2">
        <h3 class="font-semibold text-sm">{{ t('general.crew') }}</h3>
        <TooltipProvider>
          <ul class="space-y-1">
            <li v-for="member in launch.crew" :key="member.crew.id">
              <Tooltip>
                <TooltipTrigger as-child>
                  <a 
                    :href="member.crew.wikipedia" 
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-sm text-primary hover:underline"
                  >
                    {{ member.crew.name }} ({{ member.role }} • {{ member.crew.agency }})
                  </a>
                </TooltipTrigger>
                <TooltipContent>
                  <img 
                    :src="member.crew.image"
                    :alt="t('cardLaunch.crewMemberAltText', { name: member.crew.name })"
                    width="100"
                    height="100"
                    class="rounded"
                  />
                </TooltipContent>
              </Tooltip>
            </li>
          </ul>
        </TooltipProvider>
      </div>
    </CardContent>

    <CardFooter class="flex-1 items-end">
      <!-- Launch Image Dialog -->
      <Dialog v-if="launch.image">
        <DialogTrigger as-child>
          <Button variant="outline" class="w-full">
            {{ t('cardLaunch.dialogTriggerText') }}
          </Button>
        </DialogTrigger>
        <DialogContent class="lg:max-w-4xl lg:max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>
              {{ t('cardLaunch.dialogTitle', { launch: launch.name }) }}
            </DialogTitle>
          </DialogHeader>
          <DialogScrollContent>
            <img 
              :src="launch.image"
              :alt="t('cardLaunch.missionImageAltText', { launch: launch.name })"
              class="w-full h-auto rounded-lg"
            />
          </DialogScrollContent>
        </DialogContent>
      </Dialog>
    </CardFooter>
  </Card>
</template>
