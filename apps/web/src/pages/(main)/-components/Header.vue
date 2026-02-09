<script setup lang="ts">
import { useMutation } from '@tanstack/vue-query'
import { useRouter } from 'vue-router'
import { logout } from '@/api'
import { Button } from '@/components/ui/button'
import { useUser } from '../-useQuery'

const router = useRouter()

const { mutate } = useMutation({
  mutationKey: ['auth.logout'],
  mutationFn: logout,
  onSuccess: () => {
    router.push('/login')
  },
})

const { data: user } = useUser()
</script>

<template>
  <div class="flex justify-end p-2 px-8">
    <div class="flex mr-auto gap-2">
      <Button variant="link" @click="router.push('/teachers')">
        Teachers
      </Button>
      <Button v-if="user?.type === 'teacher'" variant="link" @click="router.push('/students')">
        Students
      </Button>
    </div>

    <Button variant="outline" @click="mutate">
      Logout
    </Button>
  </div>
</template>
