<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { getTeachers } from '@/api'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const { data: teachers } = useQuery({
  queryKey: ['teachers.list'],
  queryFn: getTeachers,
})
</script>

<template>
  <div class="m-8 rounded-md border p-8">
    <div class="text-xl font-bold mb-4">
      Teachers
    </div>
    <Table>
      <TableCaption>A list of teachers.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead class="w-[100px]">
            ID
          </TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>
            Group Name
          </TableHead>
          <TableHead class="text-right">
            Faculty Name
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow v-for="teacher in teachers" :key="teacher.teacher_id">
          <TableCell class="font-medium">
            {{ teacher.teacher_id }}
          </TableCell>
          <TableCell>{{ teacher.first_name }} {{ teacher.last_name }}</TableCell>
          <TableCell>{{ teacher.email }}</TableCell>
          <TableCell>
            {{ teacher.groups.join(',') }}
          </TableCell>
          <TableCell class="text-right">
            {{ teacher.faculty_name }}
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </div>
</template>
