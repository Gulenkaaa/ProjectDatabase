<script setup lang="ts">
import { useMutation } from '@tanstack/vue-query'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '@/api'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Label } from '@/components/ui/label'

const router = useRouter()

const userType = ref<'teacher' | 'student'>('student')

function changeUserType(value: 'teacher' | 'student') {
  userType.value = value
}

const { mutate } = useMutation({
  mutationFn: login,
  mutationKey: ['auth.login'],
  onSuccess: () => {
    if (userType.value === 'teacher') {
      router.push('/students')
    }

    router.push('/teachers')
  },
})
</script>

<template>
  <div>
    <Card>
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>
          Choose your account type
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Label class="mb-2">I am a {{ userType }}</Label>
        <div class="flex max-w-full items-center gap-2 mb-4">
          <Button class="w-full" :variant=" userType === 'student' ? 'default' : 'outline'" @click="changeUserType('student')">
            Student
          </Button>
          <Button class="w-full" :variant=" userType === 'teacher' ? 'default' : 'outline'" @click="changeUserType('teacher')">
            Teacher
          </Button>
        </div>
        <Button class="w-full" variant="outline" @click="mutate(userType)">
          Login
        </Button>
      </CardContent>
    </Card>
  </div>
</template>
